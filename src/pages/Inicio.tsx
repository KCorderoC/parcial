import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonToolbar  
} from '@ionic/react';

import './Inicio.css';

const Inicio: React.FC = () => {

  return (

    <IonPage>

<IonHeader>

  <IonToolbar>

    <IonButtons slot="start">
      <IonMenuButton />
    </IonButtons>

    <IonTitle>
      Presentación
    </IonTitle>

  </IonToolbar>

</IonHeader>

      <IonContent fullscreen>

        <div className="contenedor">

          <img
            src="/fotop.png"
            alt="Foto de Katerin"
            className="fotoPerfil"
          />

          <h1>
            Katerin
          </h1>

          <h2>
            Cordero Cubilete
          </h2>


        </div>

      </IonContent>

    </IonPage>

  );

};

export default Inicio;
//Katerin Cordero Cubilete
//2024-1575
