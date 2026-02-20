// A component that gets user information, email and phone number
import { useState } from 'react';

const FORM_FIELDS = {
  email: {
    label: 'Email:',
    type: 'email',
    placeholder: 'Enter your email',
    validate: (val) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? 'Please enter a valid email address' : '',
  },
  phone: {
    label: 'Phone:',
    type: 'tel',
    placeholder: 'Enter your phone number',
    validate: (val) => !/^\d{10}$/.test(val) ? 'Please enter a valid 10-digit phone number' : '',
  },
};

const useForm = (initialData) => {
  const [data, setData] = useState(initialData);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    Object.entries(FORM_FIELDS).forEach(([name, field]) => {
      if (!data[name]?.trim()) {
        newErrors[name] = `${field.label.replace(':', '')} is required`;
      } else {
        const error = field.validate(data[name]);
        if (error) newErrors[name] = error;
      }
    });
    return newErrors;
  };

  return { data, setData, errors, setErrors, validate };
};

export const UserInfoForm = () => {
  const initialData = { email: '', phone: '' };
  const form = useForm(initialData);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = ({ target: { name, value } }) => {
    form.setData((prev) => ({ ...prev, [name]: value }));
    form.errors[name] && form.setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = form.validate();

    if (Object.keys(newErrors).length === 0) {
      console.log('Form submitted:', form.data);
      setIsSubmitted(true);
      form.setData(initialData);
      setTimeout(() => setIsSubmitted(false), 3000);
    } else {
      form.setErrors(newErrors);
    }
  };

  const renderField = (name, field) => (
    <div key={name} style={{ marginBottom: '1rem' }}>
      <label htmlFor={name}>{field.label}</label>
      <input
        id={name}
        name={name}
        type={field.type}
        placeholder={field.placeholder}
        value={form.data[name]}
        onChange={handleChange}
        aria-invalid={!!form.errors[name]}
        aria-describedby={form.errors[name] ? `${name}-error` : undefined}
        style={{
          display: 'block',
          marginTop: '0.5rem',
          borderColor: form.errors[name] ? 'red' : '',
        }}
      />
      {form.errors[name] && (
        <span id={`${name}-error`} style={{ color: 'red', fontSize: '0.875rem' }}>
          {form.errors[name]}
        </span>
      )}
    </div>
  );

  return (
    <form onSubmit={handleSubmit} noValidate>
      {isSubmitted && (
        <div role="alert" style={{ color: 'green', marginBottom: '1rem' }}>
          ✓ Form submitted successfully!
        </div>
      )}
      {Object.entries(FORM_FIELDS).map(([name, field]) => renderField(name, field))}
      <button type="submit">Submit</button>
    </form>
  );
};

export default UserInfoForm;