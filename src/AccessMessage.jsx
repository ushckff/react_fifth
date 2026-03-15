import "./AccessMessage.css";

const AccessMessage = ({ age }) => {
  return (
    <div className={age >= 18 ? "adult" : "notAdult"}>
      {age >= 18 ? "Добро пожаловать!" : "Доступ запрещён"}
    </div>
  );
};

export default AccessMessage;
