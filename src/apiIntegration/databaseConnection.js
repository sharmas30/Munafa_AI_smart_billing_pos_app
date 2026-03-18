import {
	ref,
	onValue,
	getDatabase,
	set,
	get,
	push,
	remove,
	update,
} from "firebase/database";
import {
	getAuth,
	createUserWithEmailAndPassword,
	signInWithEmailAndPassword,
} from "firebase/auth";
import fire from "../config/fire";

const db = getDatabase();
const userId = "user_auth_001";
const apiPath = `shops/${userId}`;
const auth = getAuth(fire);

/* ================= CREATE / OVERWRITE (use for config) ================= */
export const setValueToDatabase = async (path, data) => {
	return await set(ref(db, `${apiPath}/${path}`), data);
};

/* ================= CREATE MULTIPLE RECORDS (use for categories/products/billing) ================= */
export const pushValueToDatabase = async (path, data) => {
	const newRef = push(ref(db, `${apiPath}/${path}`));
	await set(newRef, data);
	return newRef.key;
};

/* ================= READ ================= */
export const getValueFromDatabase = async (path) => {
	const snapshot = await get(ref(db, `${apiPath}/${path}`));
	return snapshot.exists() ? snapshot.val() : {};
};

export const listenToFirebase = (path, callback) => {
	const dbRef = ref(db, `${apiPath}/${path}`);
	return onValue(dbRef, (snapshot) => {
		const data = snapshot.exists() ? snapshot.val() : {};
		callback(data);
	});
};

/* ================= DELETE ================= */
export const deleteValueFromDatabase = async (path) => {
	return await remove(ref(db, `${apiPath}/${path}`));
};

// UPDATE
export const updateValueToDatabase = async (path, data) => {
	return await update(ref(db, `${apiPath}/${path}`), data);
};

export const registerUser = async (email, password) => {
	return await createUserWithEmailAndPassword(auth, email, password);
};

// LOGIN
export const loginUser = async (email, password) => {
	return await signInWithEmailAndPassword(auth, email, password);
};
// export const deleteValueFromDatabase = async (path) => {
// 	const db = getDatabase();
// 	const snapshot = await get(ref(db, path));

// 	return snapshot.exists() ? snapshot.val() : null;
// };

// export const pushValueToDatabase = async (path, dataToStore) => {
// 	const db = getDatabase();
// 	const newRef = push(ref(db, path));
// 	await set(newRef, dataToStore);
// 	return newRef.key;
// };
