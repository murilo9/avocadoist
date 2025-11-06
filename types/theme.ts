type ButtonDef = {
  background: string;
  text: string;
};

type CardDef = {
  background: string;
  border: string;
  text: {
    title: string;
    default: string;
  };
};

export type ThemeDef = {
  background: string;
  text: string;
  button: {
    primary: ButtonDef;
    secondary: ButtonDef;
    neutral: ButtonDef;
  };
  switchIconButton: {
    background: {
      active: string;
      unactive: string;
    };
    icon: string;
  };
  roundIconButton: {
    background: string;
    icon: string;
  };
  input: {
    background: string;
    border: string;
    text: string;
    plaecholder: string;
  };
  checkbox: {
    background: string;
    checked: string;
    unchecked: string;
  };
  switch: {
    active: string;
    unactive: string;
    background: string;
  };
  card: {
    primary: CardDef;
    neutral: CardDef;
  };
  footer: {
    border: string;
    active: string;
    unactive: string;
    text: string;
  };
  calendar: {
    text: {
      header: string;
      default: string;
      active: string;
    };
  };
};
