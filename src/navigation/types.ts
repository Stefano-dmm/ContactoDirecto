export type AfectadoTabParamList = {
  Inicio: undefined;
  Mapa: undefined;
  Ficha: undefined;
};

export type AfectadoStackParamList = {
  Tabs: { screen?: keyof AfectadoTabParamList } | undefined;
  Voz: undefined;
  Cancelar: undefined;
  Seguimiento: undefined;
  Chat: undefined;
  Ayuda: undefined;
};

export type RescatistaStackParamList = {
  Bandeja: undefined;
  Detalle: { id: string };
  Canal: { id: string };
};
