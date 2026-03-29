import { useState } from 'react';

import { useAuthSession } from '../../../../shared/hooks/useAuthSession';
import type { LoginCredentials } from '../../domain/entities/login-credentials';
import { login } from '../../application/use-cases/login';

const initialCredentials: LoginCredentials = {
  email: '',
  password: '',
};

export function useLoginScreen() {
  const { setSession } = useAuthSession();
  const [credentials, setCredentials] = useState<LoginCredentials>(initialCredentials);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const updateField = (field: keyof LoginCredentials, value: string) => {
    setCredentials((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const submit = async () => {
    if (!credentials.email.trim() || !credentials.password.trim()) {
      setError('Completa correo y contrasena para continuar.');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const session = await login({
        email: credentials.email.trim(),
        password: credentials.password,
      });

      await setSession(session);
    } catch (submissionError) {
      const message =
        submissionError instanceof Error ? submissionError.message : 'Ocurrio un error inesperado.';

      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    credentials,
    error,
    isSubmitting,
    submit,
    updateField,
  };
}
