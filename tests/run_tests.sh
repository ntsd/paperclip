#!/usr/bin/env bash
# Run the full test suite.
# Exit codes propagate: non-zero exits the build.
set -euo pipefail

REPO_ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$REPO_ROOT"

echo "==> Running test suite"

# Run the unified test runner (vitest + release-registry).
# This covers all general tests, serialized server suites, and
# release-registry unit tests in a single invocation.
pnpm run test:run

echo "==> All tests passed"
