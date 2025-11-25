# Contributing to Coda PDF Generator Pack

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to this project.

## How to Contribute

### Reporting Bugs

If you find a bug, please open an issue with:

1. **Clear title** - Describe the issue concisely
2. **Steps to reproduce** - List exact steps to recreate the bug
3. **Expected behavior** - What should happen
4. **Actual behavior** - What actually happens
5. **Environment** - Coda version, browser, etc.
6. **Screenshots** - If applicable

### Suggesting Enhancements

We welcome feature requests! Please include:

1. **Use case** - Why is this feature needed?
2. **Proposed solution** - How would it work?
3. **Alternatives** - Other approaches you've considered
4. **Examples** - Mock-ups or examples if applicable

### Pull Requests

1. **Fork the repository**
2. **Create a feature branch** - `git checkout -b feature/amazing-feature`
3. **Make your changes**
4. **Test thoroughly**
5. **Commit with clear messages**
6. **Push to your fork**
7. **Open a Pull Request**

## Development Setup

### Prerequisites

- Node.js 16+ and npm
- Coda CLI (`npm install -g @codahq/packs-sdk`)
- A Coda account for testing

### Local Setup

```bash
# Clone your fork
git clone https://github.com/YOUR_USERNAME/docs-generator.git
cd docs-generator

# Install dependencies
npm install

# Validate the pack
npm run validate

# Test the pack
npm run build
```

### Testing Your Changes

1. **Validate syntax:**
   ```bash
   npm run validate
   ```

2. **Test in Coda:**
   ```bash
   coda upload pack.ts
   ```

3. **Test with real data:**
   - Create a test Coda doc
   - Add sample data (see EXAMPLES.md)
   - Run your formula
   - Verify the output

## Code Style Guidelines

### TypeScript

- Use TypeScript strict mode
- Add types to all parameters and return values
- Use meaningful variable names
- Add comments for complex logic

### Formatting

- Indent with 2 spaces
- Use semicolons
- Single quotes for strings
- Max line length: 100 characters

### Template HTML/CSS

- Use semantic HTML5
- Keep CSS organized by component
- Add comments for major sections
- Test print styles

## Adding New Features

### Adding a New Template

1. Create a new template constant:
   ```typescript
   const MY_NEW_TEMPLATE = `<!DOCTYPE html>...`;
   ```

2. Add a new formula:
   ```typescript
   pack.addFormula({
     name: "GenerateMyDocument",
     description: "Clear description",
     // ... parameters
   });
   ```

3. Add documentation to README.md

4. Add examples to EXAMPLES.md

### Adding New Fields

1. Add placeholder to template:
   ```html
   <div>{{new_field}}</div>
   ```

2. Add parameter to formula:
   ```typescript
   coda.makeParameter({
     type: coda.ParameterType.String,
     name: "newField",
     description: "Description of new field",
   }),
   ```

3. Add to values mapping:
   ```typescript
   const values = {
     // ... existing fields
     new_field: newField,
   };
   ```

4. Update documentation

### Adding PDF Generation Services

To add a new PDF service:

1. Add network domain to pack:
   ```typescript
   pack.addNetworkDomain("api.newservice.com");
   ```

2. Add authentication if needed:
   ```typescript
   pack.setUserAuthentication({
     type: coda.AuthenticationType.HeaderBearerToken,
   });
   ```

3. Create new formula with API call:
   ```typescript
   const response = await context.fetcher.fetch({
     method: "POST",
     url: "https://api.newservice.com/convert",
     // ... configuration
   });
   ```

4. Document setup instructions in README.md

## Testing Checklist

Before submitting a PR, ensure:

- [ ] Code passes `npm run validate`
- [ ] Formula works with example data
- [ ] Generated HTML displays correctly
- [ ] Print to PDF works as expected
- [ ] All required fields handled properly
- [ ] Optional fields handled gracefully
- [ ] Empty fields don't break layout
- [ ] Special characters are escaped
- [ ] Documentation updated
- [ ] Examples added if applicable
- [ ] No breaking changes to existing formulas

## Commit Message Guidelines

Use clear, descriptive commit messages:

```
feat: Add support for custom templates
fix: Escape HTML special characters in values
docs: Update README with new examples
style: Format code with prettier
refactor: Simplify template filling logic
test: Add tests for edge cases
```

Prefixes:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Formatting changes
- `refactor:` - Code restructuring
- `test:` - Test additions/changes
- `chore:` - Maintenance tasks

## Documentation Standards

When updating docs:

1. **Be clear and concise**
2. **Use examples** - Show, don't just tell
3. **Include screenshots** - Visual aids help
4. **Update all relevant files** - README, EXAMPLES, QUICKSTART
5. **Check formatting** - Markdown should render correctly

## Community Guidelines

- Be respectful and inclusive
- Provide constructive feedback
- Help others when you can
- Follow the Code of Conduct

## Questions?

- Check existing issues and discussions
- Ask in Coda Community forum
- Tag maintainers in your issue

## Recognition

Contributors will be:
- Listed in the README
- Mentioned in release notes
- Thanked in the community

Thank you for making this project better! 🙏
