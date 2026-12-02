function Button({ buttonText, buttonStyle }) {
    return (
      <button type="button" className={buttonStyle}>
        {buttonText}
      </button>
    )
  }
  
  export default Button