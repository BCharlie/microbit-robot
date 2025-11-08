# micro:bit Robot Project

Two-microbit robot control system with TypeScript/JavaScript development in VS Code.

## Projects

- **robot-code** - Runs on the TPBot robot, receives radio commands
- **robot-remote** - Controller with button inputs, sends commands via radio

## Quick Start

### Build from Command Line

```bash
# Build robot code
./build.sh robot-code

# Build remote control
./build.sh robot-remote
```

### Deploy to micro:bit

```bash
# Plug in your micro:bit, then:
./deploy.sh robot-code    # or
./deploy.sh robot-remote
```

### Build from VS Code

1. Press `Cmd+Shift+P` (Mac) or `Ctrl+Shift+P` (Windows/Linux)
2. Type "Tasks: Run Task"
3. Select:
   - "Build Robot Code"
   - "Build Robot Remote"
   - "Deploy Robot Code"
   - "Deploy Robot Remote"
   - "Build Both Projects" (default build)

Or use `Cmd+Shift+B` for the default build task.

## Development

### Edit Code

- **robot-code/main.ts** - Robot control logic
- **robot-remote/main.ts** - Remote controller logic

### Project Structure

Each project contains:
- `main.ts` - Your TypeScript code
- `pxt.json` - Project configuration
- `pxt_modules/` - Dependencies (auto-managed)

### Radio Protocol

Commands are encoded as: `(command * 1000) + speed`

Commands:
- 1xxx - Forward
- 2xxx - Backward
- 3xxx - Left continuous
- 4xxx - Right continuous
- 5xxx - Micro turn left (tap)
- 6xxx - Micro turn right (tap)
- 9999 - Stop

## Tools

- **pxt** - MakeCode command-line tool
- **Node.js** - Required runtime (v22+)

### Useful Commands

```bash
# Build project (in project directory)
cd robot-code && pxt build

# Start local MakeCode server
cd robot-code && pxt serve

# Extract source from hex file
pxt extract ../some-file.hex
```

## Tips

- Edit in VS Code with TypeScript autocomplete
- Build hex files locally
- Flash to micro:bit by copying hex file
- Version control with git
- No browser required!
