import {
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonContent,
    IonHeader,
    IonInput,
    IonPage,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonMenuButton    
} from '@ionic/react';

import {useState} from 'react';

import './FormulaCuadratica.css'

const FormulaCuadratica: React.FC = () => {
    const [a, setA] = useState ('');
    const [b, setB] = useState ('');
    const [c, setC] = useState ('');

    const [x1, setX1] = useState ('');
    const [x2, setX2] = useState ('');

    const resolver = () => {
        const valorA = parseFloat(a);
        const valorB = parseFloat(b);
        const valorC = parseFloat(c)

        const discriminante = 
        (valorB * valorB) -
        (-4 * valorA * valorC);
        
        if (discriminante < 0) {
            setX1('No existe solucion real');
            setX2('No existe solucion real');

            return;
        } 

        const resultadoX1 =
        (-valorB + Math.sqrt(discriminante))
        /
        (2* valorA);

        const resultadoX2 =
        (-valorB - Math.sqrt(discriminante))
        /
        (2 * valorA);

        setX1(resultadoX1.toString());
        setX2(resultadoX2.toString());
        
};

    return ( 

        <IonPage>

            <IonHeader>

                <IonToolbar>
                        <IonButtons slot="start">
                            <IonMenuButton/>
                            </IonButtons>
                    <IonToolbar>
                        <IonTitle>
                        Formula Cuadratica
                        </IonTitle>
                    </IonToolbar>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">
                <IonCard>
                    <IonCardHeader>
                        <IonCardTitle>
                            Resolver Ecuacion Cuadratica
                        </IonCardTitle>

                    </IonCardHeader>
                <IonCardHeader>
                    <IonCardContent>
                        <img
                        src="/operacion.jpg"
                        alt="Formula"
                        className="formulaImagen"
                        />

                        <div className="contenedorInputs">
                            <IonInput
                            placeholder="A"
                            type="number"
                            value={a}
                            onIonInput={(e: any) =>
                                setA(e.target.value)
                            }
                            />

                            <IonInput
                            placeholder="B"
                            type="number"
                            value={b}
                            onIonInput={(e: any) =>
                                setB(e.target.value)
                            }
                            />

                            <IonInput
                            placeholder="C"
                            type="number"
                            value={c}
                            onIonInput={(e: any) =>
                                setC(e.target.value)
                            }
                            />


                        </div>

                        <IonButton
                        expand="block"
                        onClick={resolver}
                        >
                            Resolver
                        </IonButton>

                        <h2> X1 = {x1} </h2>

                        <h2> X1 = {x2} </h2>


                    </IonCardContent>
                </IonCardHeader>
                    
                </IonCard>
            </IonContent>

        </IonPage>

    );

};
export default FormulaCuadratica;
