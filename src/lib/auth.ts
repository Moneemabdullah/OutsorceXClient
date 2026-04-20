// Re-export from API layer for backward compatibility
export * from './api/auth.api';
import { getCurrentUser, loginUser, registerUser, logoutUser, forgotPassword, resetPassword } from './api/auth.api';

export { getCurrentUser, loginUser, registerUser, logoutUser, forgotPassword, resetPassword };
