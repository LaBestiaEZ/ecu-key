const Card = ({ children, className = "" }) => {
  return (
    <div className={`bg-white dark:bg-card-dark border-2 border-zinc-200 dark:border-border-dark rounded-3xl shadow-2xl shadow-primary/5 ${className}`}>
      {children}
    </div>
  );
};

export default Card;
