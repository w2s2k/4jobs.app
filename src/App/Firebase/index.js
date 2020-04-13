import FirebaseContext, { withFirebase } from './context';
import Firebase from './firebase';

const firebase = new Firebase();

export default Firebase;

export { 
    FirebaseContext,
    withFirebase,
    firebase
};