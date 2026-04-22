# Claude.md - Project Context for AI Assistance

## Project Overview

**HelpFlow** is a component library built for a student workshop focused on teaching Object-Oriented Programming (OOP) concepts through practical web development. This is a Next.js application with TypeScript and Tailwind CSS.

## Purpose

This project serves as:
1. **Educational foundation** - Pre-built components for students to learn from
2. **Building blocks** - Reusable components students will use to build features
3. **OOP demonstration** - Each component demonstrates OOP principles in practice
4. **Workshop material** - Base for a hands-on coding workshop with AI assistance

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Pattern:** Component-based architecture
- **State:** React hooks (useState)

## Design System

### Visual Identity
- **Theme:** Bold, modern, high-contrast
- **Colors:**
  - Primary: `#000000` (Black)
  - Secondary: `#FFFFFF` (White)
  - Accent: `#FFD600` (Yellow)
- **Typography:** Bold, uppercase labels for emphasis
- **Borders:** 3px thick black borders throughout
- **Corners:** Sharp (no border-radius) for bold aesthetic

### Design Principles
1. **No rounded corners** - All components have sharp edges
2. **Thick black borders** - Consistent 3px borders
3. **High contrast** - Black/white with yellow accents
4. **Component composition** - Build complex from simple

## Component Architecture

### Component Categories

#### 1. UI Components (`/components/ui`)
Basic, reusable building blocks:
- **Button** - Multiple variants (primary/black, secondary/white, accent/yellow), sizes
- **Card** - Container component with variants (default, outlined, elevated)
- **Tag** - Labels for subjects, categories (default, outlined variants)
- **Input** - Text inputs, search bars, textareas

#### 2. Layout Components (`/components/layout`)
Structural components:
- **Header** - Navigation with logo, search, action buttons
- **Sidebar** - Filter panels and info widgets

#### 3. Feature Components (`/components/features`)
Complex, composed components:
- **QuestionCard** - Complete question card with voting, tags, actions
- **FilterList** - Interactive filter lists with active states
- **Modal** - Dialog overlay for forms

### Component Structure Pattern

Each component follows this structure:
```
ComponentName/
├── ComponentName.tsx    # Main component file
└── index.ts            # Export barrel file
```

Every component includes:
1. **TypeScript interface** for props (OOP: Interface/Contract)
2. **'use client' directive** for interactive components
3. **Detailed JSDoc comments** explaining OOP concepts
4. **Variant system** for different styles (OOP: Polymorphism)
5. **Composition-friendly** design

## OOP Concepts Demonstrated

### 1. Encapsulation
Components hide implementation details:
```tsx
// Internal styling logic is hidden
<Button variant="primary">Click</Button>
```

### 2. Composition
Complex components built from simpler ones:
```tsx
<QuestionCard> // Contains:
  <Tag />
  <Button />
  // Internal layout and logic
</QuestionCard>
```

### 3. Polymorphism
Same component, different behaviors via props:
```tsx
<Button variant="primary" />   // Black button
<Button variant="accent" />    // Yellow button
```

### 4. Interfaces (TypeScript)
Type-safe contracts:
```tsx
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'accent';
  size?: 'small' | 'medium' | 'large';
  onClick?: () => void;
  disabled?: boolean;
}
```

## Code Conventions

### Naming
- **Components:** PascalCase (Button, QuestionCard)
- **Props Interfaces:** ComponentNameProps
- **Functions:** camelCase (handleClick, onFilterClick)
- **CSS Classes:** Tailwind utility classes

### TypeScript
- All components use TypeScript
- Props interfaces are exported
- Optional props have default values
- Use React.FC<PropsType> for components

### Styling
- Tailwind CSS for all styling
- No custom CSS classes (use Tailwind utilities)
- Consistent spacing with Tailwind spacing scale
- Use design system colors (primary, secondary, accent)

### File Organization
- One component per file
- Index.ts for exports
- Co-located component files in folders

## Workshop Context

### Target Audience
- Students learning web development
- Focus on OOP concept understanding
- Using AI assistance for coding

### Workshop Goals
1. Understand OOP through practical examples
2. Learn component composition
3. Practice with pre-built components
4. Build new features using existing components
5. Learn to work with AI coding assistants

### Student Tasks
Students will:
- Explore existing components
- Modify component variants
- Compose components to build features
- Create new pages using components
- Extend functionality with new components

## Important Notes for AI Assistance

### When Helping Students

1. **Reference existing patterns** - Point to similar components as examples
2. **Explain OOP concepts** - Connect code to OOP principles
3. **Use TypeScript** - All new code should be typed
4. **Follow design system** - Use black/white/yellow, sharp corners, thick borders
5. **Encourage composition** - Build with existing components first
6. **Keep it simple** - Don't over-engineer solutions

### Code Style to Maintain

```tsx
'use client'; // For interactive components

import { Component } from '@/components/...';

export interface NewComponentProps {
  // Props with comments
  label: string;
  variant?: 'default' | 'special';
  onClick?: () => void;
}

/**
 * Component description
 *
 * Demonstrates:
 * - OOP concept 1
 * - OOP concept 2
 */
export const NewComponent: React.FC<NewComponentProps> = ({
  label,
  variant = 'default',
  onClick,
}) => {
  // Component logic

  return (
    <div className="border-[3px] border-black">
      {/* JSX */}
    </div>
  );
};
```

### Common Student Questions

**Q: How do I create a new component?**
A: Follow the existing pattern - create a folder with ComponentName.tsx and index.ts, use TypeScript interface for props.

**Q: How do I style components?**
A: Use Tailwind CSS classes. Follow the design system: 3px borders, no rounded corners, black/white/yellow colors.

**Q: How do I combine components?**
A: Import and nest them - this is composition! Example: Put Tags and Buttons inside a Card.

**Q: Why TypeScript interfaces?**
A: They define the "contract" for components - what props are required, what types they accept. This is OOP!

## Development Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Run ESLint
```

## File Paths

- **Components:** `/components/{ui|layout|features}/ComponentName/`
- **Pages:** `/app/page.tsx` (showcase), `/app/layout.tsx`
- **Config:** `/tailwind.config.ts`, `/tsconfig.json`
- **Design:** `/design/` (screenshots from design workshop)

## Design Reference

Original designs are in `/design/` folder (parent directory). Key features from designs:
- Question cards with left voting column
- Dotted separators between sections
- Tag-based filtering system
- Modal forms for new questions
- Hero of the week leaderboard

## Current State

The project includes:
- ✅ Complete component library (9 components)
- ✅ Showcase page demonstrating all components
- ✅ TypeScript interfaces for all props
- ✅ Consistent design system
- ✅ Interactive examples (voting, filtering, modals)
- ✅ Responsive layout
- ✅ Ready for student workshop

## Next Steps (For Workshop)

Students can:
1. Build a question feed page
2. Create a user profile page
3. Add a subject detail page
4. Implement a leaderboard
5. Create new custom components
6. Add features like comments, bookmarks, etc.

---

**This project is designed to teach OOP through practical, hands-on component development!**
