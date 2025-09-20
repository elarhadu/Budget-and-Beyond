# Budget & Beyond - Your Financial Freedom Journey

A comprehensive React-based financial management application designed to help users track their financial journey towards freedom. Built with modern web technologies and featuring a beautiful, responsive UI.

## 🚀 Features

### 📊 Dashboard

- **Financial Overview**: Real-time net worth calculation
- **Debt Summary**: Track all debts with progress indicators
- **Savings Progress**: Monitor savings goals with visual progress bars
- **Recent Activity**: View recent payments and financial activities

### 💳 Debt Management

- **Debt Tracking**: Add and manage multiple debts (student loans, credit cards, personal loans, etc.)
- **Payment Recording**: Track payments and automatically update debt balances
- **Progress Visualization**: See debt payoff progress with interactive charts
- **Due Date Alerts**: Get notified about upcoming payment due dates

### 💰 Budget Planning

- **Income Allocation**: Set up percentage-based budget allocations
- **Visual Charts**: Interactive pie charts and bar graphs for budget visualization
- **Monthly Breakdown**: See monthly allocations for each category
- **Currency Support**: Multi-currency support (USD, GBP, CAD, GHS)

### 🎯 Savings Goals

- **Goal Setting**: Create and manage multiple savings goals
- **Progress Tracking**: Visual progress indicators for each goal
- **Category Management**: Organize goals by categories (emergency fund, vacation, car, etc.)
- **Target Dates**: Set and track target completion dates

### 📈 Investment Portfolio

- **Portfolio Tracking**: Monitor stocks, ETFs, mutual funds, bonds, and crypto
- **Performance Analysis**: Track gains/losses with percentage calculations
- **Portfolio Allocation**: Visual breakdown of investment types
- **Top Performers**: Identify your best-performing investments

## 🛠️ Technology Stack

- **Frontend**: React 18 with JSX
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS with custom components
- **UI Components**: Custom component library built on Radix UI primitives
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Build Tool**: Vite
- **Package Manager**: npm

## 📁 Project Structure

```
Budget & Beyond/
├── src/
│   ├── components/
│   │   ├── ui/                 # Reusable UI components
│   │   ├── dashboard/          # Dashboard-specific components
│   │   ├── debt/              # Debt management components
│   │   ├── savings/           # Savings goal components
│   │   ├── investments/       # Investment tracking components
│   │   └── shared/            # Shared utilities and components
│   ├── entities/              # Data models and API abstractions
│   ├── lib/                   # Utility functions
│   ├── utils/                 # Helper functions
│   ├── App.jsx               # Main application component
│   ├── main.jsx              # Application entry point
│   └── index.css             # Global styles
├── Components/               # Legacy component structure
├── Pages/                    # Page components
├── Layout.jsx                # Main layout component
├── package.json             # Dependencies and scripts
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
└── index.html               # HTML template
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd Budget & Beyond
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the application.

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Design System

### Color Palette

- **Primary**: Blue gradient (#667eea to #764ba2)
- **Success**: Green gradient (#11998e to #38ef7d)
- **Danger**: Red gradient (#ff6b6b to #ffa500)
- **Background**: Slate gradients for depth

### Typography

- **Headings**: Bold, gradient text effects
- **Body**: Clean, readable sans-serif
- **Code**: Monospace for technical content

### Components

- **Cards**: Glass-morphism effect with backdrop blur
- **Buttons**: Gradient backgrounds with hover effects
- **Forms**: Clean, accessible form controls
- **Charts**: Interactive data visualizations

## 📱 Responsive Design

The application is fully responsive and optimized for:

- **Desktop**: Full-featured experience with sidebar navigation
- **Tablet**: Adapted layout with collapsible sidebar
- **Mobile**: Touch-friendly interface with bottom navigation

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=your_api_url_here
VITE_APP_NAME=Budget & Beyond
```

### Customization

- **Currency**: Modify supported currencies in `src/components/shared/CurrencySelector.jsx`
- **Theme**: Update colors in `tailwind.config.js`
- **Data**: Modify mock data in `src/entities/` files

## 🧪 Testing

The application includes:

- **Component Testing**: Individual component functionality
- **Integration Testing**: Page-level interactions
- **Responsive Testing**: Cross-device compatibility

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

```bash
npx vercel --prod
```

### Deploy to Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Radix UI** for accessible component primitives
- **Tailwind CSS** for utility-first styling
- **Framer Motion** for smooth animations
- **Recharts** for beautiful data visualizations
- **Lucide** for consistent iconography

## 📞 Support

For support, email support@budgetandbeyond.com or join our community Discord.

---

**Budget & Beyond** - Your journey to financial freedom starts here! 💰✨
