export function Label({ htmlFor, children }) {
    return (
      <label htmlFor={htmlFor} className="block text-sm font-medium mb-1">
        {children}
      </label>
    );
  }
  
  export function FieldError({ error }) {
    if (!error) return null;
    return (
      <p role="alert" className="text-sm text-red-600 mt-1">
        {error.message}
      </p>
    );
  }