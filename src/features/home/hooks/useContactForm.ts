import { useMutation } from '@tanstack/react-query';
import { useEffect } from 'react';
import { createContactSubmission, type ContactSubmission } from '../api/contact';

export const useContactForm = () => {
  const { mutate, isPending, error, isSuccess, reset } = useMutation({
    mutationFn: createContactSubmission,
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    const submission: ContactSubmission = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      company: (formData.get('company') as string) ?? null,
      project: formData.get('project') as string,
      timeline: formData.get('timeline') as string,
    };

    mutate(submission);
  };

  useEffect(() => {
    if (isSuccess) {
      const timer = setTimeout(() => reset(), 5000);
      return () => clearTimeout(timer);
    }
  }, [isSuccess, reset]);

  return { handleSubmit, isLoading: isPending, error, isSuccess };
};
