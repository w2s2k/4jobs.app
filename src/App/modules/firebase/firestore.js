
const useFirestoreDoc = (ref) => {
    const [docState, setDocState] = useState({
      isLoading: true,
      data: null
    });
    
    useEffect(() => {
      return ref.onSnapshot(doc => {
        setDocState({
          isLoading: false,
          data: doc      
        });
      });
    }, []);
    
    return docState;
  }
  
  const FirestoreProvider = () => {
    const ref = firestore().collection('todos').doc('1');
    const { isLoading, data } = useFirestoreDoc(ref);
    
    return <>
      {isLoading && <Loading />}
      {data && <p>{data.data().name}</p>}
    </>
  }