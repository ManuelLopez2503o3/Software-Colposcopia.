export const containerStyle = {
  backgroundColor: "#ffffff",
  borderRadius: "8px",
  boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)", 
  border: "1px solid #ddd",
  marginTop: "130px",
  marginLeft: "80px",
  width: "90%",
  height: "calc(100vh - 150px)",
};

export const marginAuto = {
  margin: "20px auto",
};

export const ButtonAdd = {
  display: "block",
  marginRight: "20px",
  marginBottom: "10px",
  float: "right",
};

  export const columnFlexContainer = {
    margin: "10px",
    paddingTop: "0px",
    display: "flex",
    flexDirection: "column",
  };

  export const headingStyle = {
    margin: "0 0 10px 0",
    marginLeft: "180px",
    fontSize: "20px",
    textAlign: "left",
  };

export const buttonAddStyle = {
  display: "block",
  marginRight: "20px",
  marginBottom: "10px",
  float: "right",
};

export const paragraphStyle = {
  display: "block",
  fontSize: "20px",
  marginLeft: "25px",
};

export const PersonIconStyle = {
  erticalAlign: "middle", marginRight: "8px"
};

export const spanStyle = {
  fontFamily: "Courier New",
  fontSize: "13px",
};

export const spanStyle2 = {
  cursor: "pointer",
  color: "#1b70a6",
  fontWeight: "bold",
};

export const getSelectStyles = (errors = {}) => ({
  control: (base) => ({
    ...base,
    margin: '8px 0',
    height: '56px',
    minHeight: '56px',
    padding: '0 14px',
    borderColor: errors?.sexo ? 'red' : 'rgba(0, 0, 0, 0.23)',
  }),
  menu: (base) => ({
    ...base,
    zIndex: 100,
  }),
  option: (base) => ({
    ...base,
    padding: '10px',
  }),
});

export const errorMessageStyle = {
  color: "red",
};

export const SelectStyle = {
  control: (base) => ({
      ...base,
      margin: "8px 0",
    }),
    menu: (base) => ({
      ...base,
      backgroundColor: "white",
      zIndex: 9999,
    }),
};

export const DialogStyle = {
  backgroundColor: "#fff",
  borderRadius: "10px",
  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
};

export const DialogTittleStyle = {
  textAlign: "center",
  fontWeight: "bold",
  color: "#1b70a6",
};

export const DialogContentStyle = {
  textAlign: "center"
};

export const confirmationTextStyle = {
  fontSize: "16px",
  color: "#333",
};

export const DialogActionsStyle = {
  justifyContent: "center"
};

export const ButtonSecondaryStyle = {
  marginRight: "10px"
};