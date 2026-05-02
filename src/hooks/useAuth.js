import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import api from '../services/axios';            // central Axios instance
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logout as logoutAction,
} from '../redux/slices/authSlice';

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, token, loading, error } = useSelector((state) => state.auth);

  /** Log in with email & password */
  const login = async (email, password) => {
    try {
      dispatch(loginStart());
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      dispatch(loginSuccess(data));
      navigate('/');
    } catch (err) {
      dispatch(loginFailure(err.response?.data?.message || 'Login failed'));
    }
  };

  /** Register new account */
  const register = async (username, email, password) => {
    try {
      dispatch(loginStart());
      await api.post('/auth/register', { username, email, password });
      // Auto‑login after register
      await login(email, password);
    } catch (err) {
      dispatch(loginFailure(err.response?.data?.message || 'Registration failed'));
    }
  };

  /** Log out and clear state */
  const logout = () => {
    localStorage.removeItem('token');
    dispatch(logoutAction());
    navigate('/login');
  };

  return {
    user,
    token,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!token,
  };
};
