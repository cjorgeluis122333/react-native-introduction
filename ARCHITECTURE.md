# Architecture

## Structure

- `src/app`: app entrypoint and global providers
- `src/shared`: reusable pieces shared across many features
- `src/features`: isolated feature modules

## Feature Convention

Each feature can grow using these layers:

- `domain`: business models and contracts
- `application`: use cases and orchestration
- `presentation`: screens, hooks and UI pieces for that feature
