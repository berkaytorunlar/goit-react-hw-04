import css from "./ErrorMessage.module.css";

const ErrorMessage = () => {
  return <p className={css.error}>Something went wrong. Try again!</p>;
};

export default ErrorMessage;
