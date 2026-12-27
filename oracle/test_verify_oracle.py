"""Regression tests for oracle coverage and error reporting, without native oracles."""
import contextlib
import io
import json
import unittest
from types import SimpleNamespace
from unittest import mock

from oracle import verify_oracle as oracle


URDF = [{"format": "urdf", "name": name} for name in ("planar_2link", "ur5", "franka_panda")]
MJCF = [{"format": "mjcf", "name": name} for name in ("push_cube", "peg_in_hole")]


class OracleTests(unittest.TestCase):
    def test_seed_sweep_requires_distinct_complete_samples(self):
        def batch(n):
            return json.dumps([dict(case, q=[n], v=[0], a=[0]) for case in URDF])

        valid = batch(0) + "\n" + batch(1)
        self.assertEqual(len(oracle.read_samples(valid, {"urdf"}, 2)), 2)
        for invalid in (batch(0), batch(0) + "\n" + batch(0), batch(0) + "\n[]"):
            with self.assertRaises(ValueError):
                oracle.read_samples(invalid, {"urdf"}, 2)

    def test_coverage(self):
        oracle.check_coverage(URDF, {"urdf"})
        oracle.check_coverage(MJCF, {"mjcf"})
        oracle.check_coverage(URDF + MJCF, {"urdf", "mjcf"})
        for cases in ([], URDF, MJCF, URDF + MJCF[:1], URDF + MJCF + MJCF[:1],
                      URDF + MJCF[:1] + [{"name": "peg_in_hole", "format": "urdf"}]):
            with self.subTest(cases=cases), self.assertRaises(ValueError):
                oracle.check_coverage(cases, {"urdf", "mjcf"})

    def test_operators_and_finite_errors(self):
        for fmt, count in (("urdf", 24), ("mjcf", 6)):
            self.assertEqual(len(oracle.OPERATORS[fmt]), count)
            errs = dict.fromkeys(oracle.OPERATORS[fmt], 0.0)
            oracle.check_errors(fmt, errs)
            del errs["ke"]
            for patch in ({}, {"unexpected": 0.0}, {"ke": float("nan")}, {"ke": float("inf")}):
                with self.subTest(fmt=fmt, patch=patch), self.assertRaises(ValueError):
                    oracle.check_errors(fmt, {**errs, **patch})

    def test_hybrid_error(self):
        self.assertAlmostEqual(oracle.max_err(11, 10), 0.1)
        self.assertAlmostEqual(oracle.max_err([11, 0.7], [10, 0.5]), 0.2)
        with self.assertRaises(ValueError):
            oracle.max_err([1], [1, 1])

    def test_cli_single_and_dual_coverage(self):
        for use_pin, use_mj, total in ((True, False, 72), (False, True, 12), (True, True, 84)):
            with self.subTest(pin=use_pin, mujoco=use_mj):
                report = self.run_cli(use_pin, use_mj)
                self.assertIn(f"**PASS**，已检查 {total}/{total} 项", report)
                self.assertIn("|a - b| / max(1, |b|)", report)

    def test_cli_fails_without_results_or_with_invalid_errors(self):
        with self.assertRaises(SystemExit):
            self.run_cli(False, False)
        for value in (float("nan"), float("inf"), 1e-10):
            with self.subTest(error=value), self.assertRaises(SystemExit):
                self.run_cli(False, True, value)

    def run_cli(self, use_pin, use_mj, error=0.0):
        def compare(case):
            errs = dict.fromkeys(oracle.OPERATORS[case["format"]], 0.0)
            errs["ke"] = error
            return errs

        flags = ["verify_oracle", "--write-report", "report.md"]
        if use_pin:
            flags.append("--require-pinocchio")
        if use_mj:
            flags.append("--require-mujoco")
        version = SimpleNamespace(__version__="test")
        dump = SimpleNamespace(stdout=json.dumps(URDF + MJCF))
        output = mock.mock_open()
        with (
            mock.patch.multiple(oracle, create=True, HAS_PINOCCHIO=use_pin, HAS_MUJOCO=use_mj,
                                pin=version, mujoco=version,
                                verify_pinocchio_case=compare, verify_mujoco_case=compare),
            mock.patch.object(oracle.subprocess, "run", return_value=dump),
            mock.patch.object(oracle.sys, "argv", flags),
            mock.patch.dict(oracle.os.environ, {"GITHUB_STEP_SUMMARY": ""}),
            mock.patch("builtins.open", output),
            contextlib.redirect_stdout(io.StringIO()),
            contextlib.redirect_stderr(io.StringIO()),
        ):
            oracle.main()
        return output().write.call_args.args[0]
