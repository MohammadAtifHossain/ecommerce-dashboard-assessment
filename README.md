![Offshore Staffing Solutions](https://offshorestaffingsolutions.com/wp-content/uploads/2025/03/OSS-768x439.png)


# React Frontend Developer Technical Assessment

## Task Overview
Build a responsive E-Commerce Dashboard that fetches and displays products from an API within **2 hours**.

## Time Limit: 2 hours
The timer starts when you accept this assignment. Complete as much as possible within the timeframe.

## Requirements

### 1. API Integration
- Fetch products from: `https://fakestoreapi.com/products`
- Implement loading state while fetching
- Handle API errors gracefully (show error message if API fails)
- Display total number of products

### 2. Product Display
- Create a responsive grid layout (3 columns on desktop, 2 on tablet, 1 on mobile)
- Each product card must show:
  - Product image
  - Title (max 2 lines, then ellipsis)
  - Price with currency symbol
  - Category with badge/tag
  - Rating stars (out of 5)
  - "Add to Cart" button (static - no need for functionality)

### 3. Filtering Feature
- Add a dropdown to filter products by category
- Categories should be fetched from: `https://fakestoreapi.com/products/categories`
- Implement "All Categories" option

### 4. Responsive Design
- Mobile-first approach
- Use CSS Flexbox/Grid
- Ensure proper spacing and typography
- Cards should have hover effects

### 5. Code Quality
- Clean, organized component structure
- Proper error handling
- Meaningful variable names
- Comments where necessary

## Getting Started

1. Opcen This repo via github codespace.
2. Install dependencies: `npm install`
3. Start development server: `npm run dev`
4. Open browser: Navigate to `http://localhost:{PORT}`

## Project Structure
```
src/
├── components/     # Reusable components
├── App.jsx        # Main application component
├── App.css        # Main styles
└── main.jsx       # Application entry point
```

## Design Guidelines
- Use a clean, modern color scheme
- Ensure good contrast for accessibility
- Implement smooth transitions
- Maintain consistent spacing

## Completion Checklist
- API data fetched and displayed
- Responsive grid layout implemented
- Filter by category working
- Loading and error states handled
- Clean, organized code
- Responsive design on all screen sizes

## Submission Instructions
- Commit your code regularly with meaningful messages
- Push to your assigned repository before time expires
- Take a screenshot of your completed dashboard
- Add screenshot in `README.md` file

## Attach Screenshot Here
![Offshore Staffing Solutions](https://i.pinimg.com/736x/5d/1a/e5/5d1ae5749d7c5502c6445639816d8457.jpg)

## Available Resources
- React Documentation: https://react.dev/learn
- FakeStore API Documentation: https://fakestoreapi.com/docs
- You can use any online resources, but copying and pasting entire solutions is not allowed. Please avoid using ChatGPT or any other AI tools.

## Issues During Assessment
- GitHub Classroom: Contact the hiring team
- API not working: Use mock data as fallback (explain in comments)
- Local setup: Describe the issue in your final commit

## Important Notes
- The timer is strict - submit whatever you have when time expires
- Focus on functionality first, then polish
- We value clean code over incomplete features
- Browser developer tools are allowed

## Evaluation Criteria
- Functionality (30%): Does it work as specified?
- Code Quality (30%): Clean, maintainable, well-structured
- UI/UX (30%): Responsive, visually appealing, user-friendly
- Problem Solving (10%): How you handle challenges

# Good luck! We're excited to see what you build!

