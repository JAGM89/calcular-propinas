import { useState } from "react";

export const usePropina = () => {
  const [numero1, setNumero1] = useState('');
  const [propina, setPropina] = useState('');

  const calcularTotal = () => {
    if (numero1 > 0 && propina) {
      return (numero1 + (numero1 * propina) / 100).toFixed(2);
    }
    return null;
  };


  const calcularPropina = () => {
    if (numero1 > 0 && propina) {
      return ((numero1 * propina) / 100).toFixed(2);
    }
    return null;
  };



  return {
    numero1,
    setNumero1,
    propina,
    setPropina,
    calcularTotal,
    calcularPropina,
  };
};
