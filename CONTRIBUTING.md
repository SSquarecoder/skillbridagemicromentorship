# Contributing to SkillBridge

First off, thank you for considering contributing to SkillBridge! It's people like you that make SkillBridge such a great tool.

## Code of Conduct

This project and everyone participating in it is governed by the SkillBridge Code of Conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to [support@skillbridge.com](mailto:support@skillbridge.com).

## How Can I Contribute?

### Reporting Bugs

Before creating bug reports, please check the existing issues list as you might find out that you don't need to create one. When you are creating a bug report, please include as many details as possible:

* **Use a clear and descriptive title**
* **Describe the exact steps to reproduce the problem**
* **Provide specific examples to demonstrate the steps**
* **Describe the behavior you observed and what behavior you expected**
* **Include screenshots if possible**
* **Include your environment details** (OS, Node version, browser, etc.)

### Suggesting Enhancements

Enhancement suggestions are tracked as GitHub issues. When creating an enhancement suggestion, please include:

* **Use a clear and descriptive title**
* **Provide a detailed description of the suggested enhancement**
* **Explain why this enhancement would be useful**
* **List some examples of how it would be used**

### Pull Requests

* Fill in the required template
* Do not include issue numbers in the PR title
* Follow the JavaScript/React styleguide
* Include thoughtfully-worded, well-structured tests
* Document new code
* End all files with a newline

## Development Setup

### Prerequisites
- Node.js 14+
- MongoDB 4+
- npm or yarn

### Setup Steps

1. **Fork and Clone**
```bash
git clone https://github.com/YOUR-USERNAME/skillbridge.git
cd skillbridge
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm start
```

3. **Frontend Setup**
```bash
cd frontend
npm install
npm start
```

## Styleguide

### Git Commit Messages

* Use the present tense ("Add feature" not "Added feature")
* Use the imperative mood ("Move cursor to..." not "Moves cursor to...")
* Limit the first line to 72 characters or less
* Reference issues and pull requests liberally after the first line

Examples:
```
Add session booking duplicate prevention
Fix token expiration handling in API interceptor
Update README with deployment instructions
```

### JavaScript Styleguide

* Use 2 spaces for indentation
* Use camelCase for variables and functions
* Use PascalCase for React components
* Use meaningful variable names
* Add comments for complex logic
* Keep functions small and focused

### React Styleguide

* Use functional components with hooks
* Keep components focused on a single responsibility
* Extract reusable logic into custom hooks
* Use prop-types or TypeScript for type checking
* Organize imports in this order:
  1. React imports
  2. Third-party imports
  3. Local component imports
  4. Style imports

Example:
```javascript
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import './StudentDashboard.css';
```

### CSS Styleguide

* Use CSS variables for colors and common values
* Follow BEM naming convention when appropriate
* Mobile-first responsive design
* Keep specificity low
* Group related styles together

## Testing

Before submitting a pull request:

1. **Manual Testing**
   - Test all affected features
   - Check console for errors
   - Test on different screen sizes
   - Test with different user roles

2. **Code Quality**
   - Run linter (if configured)
   - Check for console.log statements
   - Ensure no commented-out code
   - Verify error handling

## Project Structure

```
Skill Bridge/
├── backend/
│   ├── config/       # Configuration files
│   ├── middleware/   # Express middleware
│   ├── models/       # MongoDB models
│   ├── routes/       # API routes
│   └── server.js     # Entry point
└── frontend/
    └── src/
        ├── components/  # Reusable components
        ├── pages/       # Page components
        ├── services/    # API services
        ├── styles/      # CSS files
        └── utils/       # Utility functions
```

## API Development Guidelines

### Adding New Endpoints

1. **Define the route** in appropriate routes file
2. **Add authentication** middleware if needed
3. **Validate input** data
4. **Handle errors** gracefully
5. **Document** the endpoint in README

Example:
```javascript
// routes/student.js
router.post('/session', auth, async (req, res) => {
  try {
    // Validate input
    const { mentorId } = req.body;
    if (!mentorId) {
      return res.status(400).json({ message: 'Mentor ID required' });
    }
    
    // Business logic
    // ...
    
    res.status(201).json({ message: 'Session created' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});
```

### Model Guidelines

* Use Mongoose schemas
* Add timestamps: `{ timestamps: true }`
* Define indexes for frequently queried fields
* Add validation rules
* Use proper data types

## Component Development Guidelines

### Creating New Components

1. **Create component file** in `src/components/`
2. **Create CSS file** in `src/styles/`
3. **Import and use** in parent components
4. **Document props** with comments
5. **Add to README** if reusable

Example:
```javascript
// components/NewComponent.js
import React from 'react';
import '../styles/NewComponent.css';

/**
 * NewComponent - Description of what it does
 * @param {string} title - The title to display
 * @param {function} onClick - Click handler
 */
const NewComponent = ({ title, onClick }) => {
  return (
    <div className="new-component">
      <h2>{title}</h2>
      <button onClick={onClick}>Click me</button>
    </div>
  );
};

export default NewComponent;
```

## Documentation

* Update README.md for new features
* Add JSDoc comments for functions
* Document API endpoints
* Include examples for complex features
* Keep documentation in sync with code

## Code Review Process

1. **Submit PR** with clear description
2. **Wait for review** (usually within 48 hours)
3. **Address feedback** if requested
4. **Merge** once approved

### Review Checklist

- [ ] Code follows style guidelines
- [ ] Tests pass (if applicable)
- [ ] Documentation updated
- [ ] No console errors
- [ ] Tested manually
- [ ] Commit messages are clear

## Community

* Join discussions in Issues
* Help others with their questions
* Share your use cases
* Provide feedback

## Questions?

Feel free to open an issue with your question or email us at [support@skillbridge.com](mailto:support@skillbridge.com).

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to SkillBridge! 🎓
