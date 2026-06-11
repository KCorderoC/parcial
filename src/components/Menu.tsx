import {
  IonContent,
  IonHeader,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonTitle,
  IonToolbar
} from '@ionic/react';

import './Menu.css';

const Menu: React.FC = () => {

  return (

    <IonMenu contentId="main-content">

      <IonHeader>

        <IonToolbar>

          <IonTitle>
            Menú
          </IonTitle>

        </IonToolbar>

      </IonHeader>

      <IonContent>

        <IonList>

          <IonItem routerLink="/inicio">

            <IonLabel>
              Presentación
            </IonLabel>

          </IonItem>

          <IonItem routerLink="/tablamultiplicar">

            <IonLabel>
              Tabla de Multiplicar
            </IonLabel>

          </IonItem>

          <IonItem routerLink="/formulacuadratica">

            <IonLabel>
              Fórmula Cuadrática
            </IonLabel>

          </IonItem>

        </IonList>

      </IonContent>

    </IonMenu>

  );

};

export default Menu;