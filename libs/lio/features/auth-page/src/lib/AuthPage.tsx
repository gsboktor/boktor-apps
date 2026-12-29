import { AuthForm } from './components/AuthForm';
import { AuthHeader } from './components/AuthHeader';

export function AuthPage() {
  return (
    <div id="auth-page-container" className="flex items-center justify-center max-h-full">
      <div id="auth-page-content" className="max-w-md w-96 space-y-8">
        <div id="auth-page-card" className="bg-white rounded-lg shadow-md p-8">
          <AuthHeader />
          <AuthForm />
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
