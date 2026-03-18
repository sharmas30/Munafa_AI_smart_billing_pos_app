import { initializeApp } from "firebase/app";
import "firebase/database";

const firebaseConfig = {
	apiKey: "AIzaSyA4NEEut3iNMc7PP4ee4LeDcrnbFFeAbt8",
	authDomain: "ecommobileappreactnative.firebaseapp.com",
	databaseURL: "https://ecommobileappreactnative-default-rtdb.firebaseio.com",
	projectId: "ecommobileappreactnative",
	storageBucket: "ecommobileappreactnative.firebasestorage.app",
	messagingSenderId: "519761569309",
	appId: "1:519761569309:web:6339563868b251cc6c48f4",
};

const fire = initializeApp(firebaseConfig);
export default fire;
