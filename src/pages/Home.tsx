import { IonContent, IonHeader, IonList, IonPage, IonText, IonTitle, IonToolbar } from '@ionic/react';
import ExploreContainer from '../components/ExploreContainer';
import './Home.css';

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Perfil</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <div id="container">
      <h1>Mi perfil</h1>
      <div className="miniContainer">
        <IonText>
      <strong>Nombre:</strong> Mauro Félix
        </IonText>
      </div>
      <div className="miniContainer">
      <IonText>
      <strong>Grupo:</strong> 6toC
      </IonText>
      </div>
      <div className="miniContainer">
      <IonText>
      <strong>Materia:</strong> DAMM
      </IonText>
      </div>
      <div className="miniContainer">
      <IonText>
      <strong>Correo:</strong> 19067@portalcedi.edu.mx
      </IonText>
      </div>
      <div className="miniContainer">
      <IonText>
      <strong>Descripcion:</strong> Esta es una breve descripcion acerca de mi perfil.
      </IonText>
      </div>
    </div>
        <ExploreContainer />
      </IonContent>
    </IonPage>
  );
};

export default Home;
