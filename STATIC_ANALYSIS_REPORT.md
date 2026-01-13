# Static Analysis Report — skrio-50490-51982

This report summarizes static analysis findings for both backend and frontend without modifying application code.

## Scope
- Backend: `skrio-50490-51982/backend` (Python/Flask)
- Frontend: `skrio-50490-51982/frontend` (React / Create React App)

## Backend (Python/Flask)

### Baseline checks
- `python -m compileall skrio-50490-51982/backend`: PASS (no syntax errors)

### Linting & style tools run
- Ruff: `ruff check .`
- Flake8: `flake8 .`
- Black: `black --check .`
- Pylint: `pylint main.py managers/*.py -rn -sn`

### Key findings

#### Ruff (errors)
- `main.py`
  - `F841` local variable `e` assigned but unused in `except KeyboardInterrupt as e`
  - `E722` bare `except:` used
- `managers/taskBook.py`
  - `F841` local variable `e` assigned but unused in `except Exception as e`

#### Black formatting check
- `black --check .`: FAIL — would reformat:
  - `backend/main.py`
  - `backend/managers/db.py`
  - `backend/managers/loginManager.py`
  - `backend/managers/sessionManager.py`
  - `backend/managers/taskBook.py`

#### Flake8 (high volume)
Typical categories:
- Whitespace/formatting: `E2xx`, `W291`, `W293`
- Blank line rules: `E302`, `E303`, `E305`
- Line length: `E501`
- Missing final newline: `W292`
- Error patterns:
  - `E722` bare `except`
  - `F841` unused local variables

#### Pylint highlights
- Missing docstrings (module/function level)
- Naming style (snake_case) violations: e.g. `newData`, `HandleLogin`, `HandleRegister`, `generateHash`
- `loginManager.py` redefines built-in name `hash` (variable)
- Broad exception catches (`except Exception`) in several places
- Import errors reported in this environment (may be environment-related): `flask_cors`, `pymongo`, `bcrypt`

### Dependency and security checks
- `pip check`: PASS
- `pip-audit -r requirements.txt`: vulnerabilities found (12 issues in 4 packages):
  - `aiohttp 3.12.14` → fix `3.13.3` (multiple advisories)
  - `marshmallow 3.26.1` → fix `3.26.2` or `4.1.2`
  - `werkzeug 3.1.3` → fix `3.1.4` / `3.1.5`
  - `scapy 2.6.1` → advisory present (no fix version shown in output)

### Suggested fixes (backend)
1. Replace `except:` with `except Exception as exc:` and log/return appropriately.
2. Remove unused exception variables (or actually use them).
3. Run `black` and adopt a linter configuration file for consistent formatting/linting.
4. Avoid printing secrets such as `MONGO_URI`.
5. Narrow broad exception handlers and standardize return types.

---

## Frontend (React / CRA)

### Dependency health
- Initial `npm ls --depth=0`: missing dependencies (no `node_modules` present)
- `npm install --ignore-scripts --no-audit --no-fund`: completed successfully

### ESLint
- `npx eslint "src/**/*.{js,jsx}"`: PASS (no rule violations reported)

### Security audit (npm)
- `npm audit --audit-level=moderate`: 16 vulnerabilities (4 moderate, 12 high)
Notable advisories mentioned in output:
- `axios` DoS advisory affecting versions `1.0.0 - 1.11.0`
- `glob` command injection (transitive)
- `node-forge` ASN.1 vulnerabilities
- `nth-check`, `postcss`, `qs`, `webpack-dev-server` issues (transitive via build chain)

### Suggested fixes (frontend)
1. Address `npm audit` findings; many are transitive via `react-scripts@5.0.1`.
2. Consider upgrading the toolchain (CRA/react-scripts) or migrating to a maintained build stack if necessary.
3. Upgrade/pin `axios` if a non-vulnerable compatible version is available.

---

## Overall priority list
1. Security updates (backend packages and frontend transitive dependencies).
2. Backend exception handling correctness (remove bare except; avoid unused vars; reduce broad exception catches).
3. Backend formatting/lint hygiene (Black + linter config + consistent naming).
