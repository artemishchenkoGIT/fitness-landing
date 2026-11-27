import type { FieldError, UseFormRegisterReturn } from 'react-hook-form';

interface TextInputProps {
  type?: 'text' | 'email' | 'textarea';
  placeholder: string;
  register: UseFormRegisterReturn;
  error?: FieldError;
  className?: string;
}

function TextInput({
  type = 'text',
  placeholder,
  register,
  error,
  className,
}: TextInputProps) {
  const inputClass = `baseStyles ${className || ''}`;

  return (
    <div className="relative mb-1">
      {type === 'textarea' ? (
        <textarea
          placeholder={placeholder}
          className={inputClass}
          rows={4}
          {...register}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          className={inputClass}
          {...register}
        />
      )}
      {error && (
        <p className="text-primary-500 text-sm italic absolute bottom-0">
          {error.message}
        </p>
      )}
    </div>
  );
}

export default TextInput;
