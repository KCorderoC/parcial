import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonPage,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonToolbar
} from '@ionic/react';

import './FormulaCuadratica.css';

import { useState } from 'react';

const TablaMultiplicar: React.FC = () => {

  const [numero, setNumero] = useState('');

  const [tabla, setTabla] = useState<string[]>([]);

  const generarTabla = () => {

    const num = parseInt(numero);

    if (isNaN(num)) {

      setTabla([]);

      return;

    }

    const resultado: string[] = [];

    for (let i = 1; i <= 14; i++) {

      resultado.push(
        `${num} × ${i} = ${num * i}`
      );

    }

    setTabla(resultado);

  };

  return (

    <IonPage>

      <IonHeader>

        <IonToolbar>
    <IonButtons slot="start">
      <IonMenuButton />
    </IonButtons>

          <IonTitle>
            Tabla de Multiplicar
          </IonTitle>

        </IonToolbar>

      </IonHeader>

      <IonContent className="ion-padding">

        <IonCard>

          <IonCardHeader>

            <IonCardTitle>
              Generador de Tabla
            </IonCardTitle>

          </IonCardHeader>

          <IonCardContent>

            <IonInput
              value={numero}
              placeholder="Ingrese un número"
              type="number"
              onIonInput={(e: any) =>
                setNumero(e.target.value)
              }
            />

            <IonButton
              expand="block"
              onClick={generarTabla}
            >
              Generar Tabla
            </IonButton>

            <IonList>

              {tabla.map((fila, index) => (

                <IonItem key={index}>

                  <IonLabel>

                    {fila}

                  </IonLabel>

                </IonItem>

              ))}

            </IonList>

          </IonCardContent>

        </IonCard>

      </IonContent>

    </IonPage>

  );

};

export default TablaMultiplicar;

//Katerin Cordero Cubilete
//2024-1575