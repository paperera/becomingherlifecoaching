import { type ReactNode, useEffect, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ComingSoonPage } from '@/components/coming-soon';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { SiteShell } from '@/components/site-shell';
import HomePage from '@/pages/home';
import AboutPage from '@/pages/about';
import CoachingPage from '@/pages/coaching';
import PackagePage from '@/pages/package';
import ContactPage from '@/pages/contact';
import NotFound from '@/pages/not-found';
import { Route, Switch, useLocation, Router as WouterRouter } from 'wouter';

const queryClient = new QueryClient();
const projectBasePath = '/becomingherlifecoaching';
const accessSessionKey = 'becoming-her-access-granted';
const routeMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Life Coaching for Women | Melanie Abney',
    description: 'A supportive introduction to life coaching for women considering change, seeking clarity, and finding their own next step with Melanie Abney.',
  },
  '/about': {
    title: 'About Melanie Abney | Becoming Her',
    description: 'Meet Coach Melanie Abney, learn about her faith-centered coaching approach, and find quick links to book a session or discovery call.',
  },
  '/coaching': {
    title: 'Life Coaching | Becoming Her with Melanie Abney',
    description: 'Explore identity, confidence, clarity, and purpose with Becoming Her Life Coaching, and take the next step with Coach Melanie Abney.',
  },
  '/package': {
    title: 'Coaching Package | Becoming Her Life Coaching',
    description: 'Explore the Becoming Her on Purpose coaching package, what’s included, investment options, and book a coaching session.',
  },
  '/contact': {
    title: 'Contact & Booking | Becoming Her',
    description: 'Choose a free discovery call or coaching session and book directly with Becoming Her Life Coaching.',
  },
};

function RouteMetadata() {
  const [location] = useLocation();
  useEffect(() => {
    const meta = routeMeta[location] ?? {
      title: 'Page not found | Becoming Her Life Coaching',
      description: 'The page you are looking for could not be found. Explore Becoming Her Life Coaching with Melanie Abney.',
    };
    document.title = meta.title;
    const setMeta = (selector: string, attribute: string, value: string) => {
      const element = document.querySelector<HTMLMetaElement>(selector);
      if (element) element.setAttribute(attribute, value);
    };
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
  }, [location]);
  return null;
}

function Router() {
  return (
    <RoutedErrorBoundary>
      <RouteMetadata />
      <SiteShell>
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/about" component={AboutPage} />
          <Route path="/coaching" component={CoachingPage} />
          <Route path="/package" component={PackagePage} />
          <Route path="/contact" component={ContactPage} />
          <Route component={NotFound} />
        </Switch>
      </SiteShell>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  const [accessGranted, setAccessGranted] = useState(
    () => window.sessionStorage.getItem(accessSessionKey) === 'granted',
  );
  const routerBase = window.location.pathname === projectBasePath || window.location.pathname.startsWith(`${projectBasePath}/`)
    ? projectBasePath
    : '';

  if (!accessGranted) {
    return <ComingSoonPage onUnlock={() => setAccessGranted(true)} />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={routerBase}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
