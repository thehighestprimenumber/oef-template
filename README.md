# CityCatalyst Components Test Package

This is a test package for demonstrating and testing CityCatalyst components.

## Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Clean build artifacts
npm run clean

# Clean everything (including node_modules)
npm run clean:all
```

## Build Artifacts

The following files are automatically ignored by git and should not be committed:
- `*.js` files (except `next.config.js`)
- `*.d.ts` files (except `next-env.d.ts`)
- `*.d.ts.map` files
- `.next/` directory
- `node_modules/` directory

## Notes

- TypeScript is configured with `noEmit: true` to prevent generating `.js` files during development
- Next.js handles the build process and generates files in the `.next/` directory
- Use `npm run clean` to remove any unwanted build artifacts
