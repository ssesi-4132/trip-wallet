import {initializeApp} from 'firebase/app';
import {getAuth,connectAuthEmulator,onAuthStateChanged,signInWithEmailAndPassword,signOut} from 'firebase/auth';
import {initializeFirestore,connectFirestoreEmulator,doc,collection,setDoc,deleteDoc,onSnapshot} from 'firebase/firestore';
// 적는 사람 모두가 함께 쓰는 계정. 비밀번호는 Firebase에만 있고 이 코드에는 없다.
const WRITER='writer@example.com';
window.openWallet=function(cfg,tripId){
  const app=initializeApp(cfg),auth=getAuth(app),fs=initializeFirestore(app,{ignoreUndefinedProperties:true});
  if(cfg.emulator){connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectFirestoreEmulator(fs,'127.0.0.1',8080)}
  const p=x=>'trips/'+tripId+'/'+x,opt={includeMetadataChanges:true};
  return {
    set:(x,d)=>setDoc(doc(fs,p(x)),d),
    del:x=>deleteDoc(doc(fs,p(x))),
    watchDoc:(x,cb,err)=>onSnapshot(doc(fs,p(x)),opt,s=>cb(s.exists()?s.data():null,s.metadata.fromCache),err),
    watchAll:(x,cb,err)=>onSnapshot(collection(fs,p(x)),opt,s=>cb(s.docs.map(d=>({...d.data(),id:d.id})),s.metadata.fromCache),err),
    onWriter:cb=>onAuthStateChanged(auth,u=>cb(u?.email===WRITER)),
    unlock:pw=>signInWithEmailAndPassword(auth,WRITER,pw),
    lock:()=>signOut(auth)
  };
};
