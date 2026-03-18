// PRODUCT SCREEN //

export const setRetailBillingDetails = (item) => {
	localStorage.setItem("retailBillingDetails", JSON.stringify(item));
};

export const getRetailBillingDetails = () => {
	const ProductScreenItem = localStorage.getItem("retailBillingDetails")
		? JSON.parse(localStorage.getItem("retailBillingDetails"))
		: {};
	return ProductScreenItem;
};

export const cleanRetailBillingDetails = () => {
	localStorage.removeItem("retailBillingDetails");
};

// SIGNIN and REGISTER SCREEN //

export const setUserInfo = (data) => {
	localStorage.setItem("userWebRugInfo", JSON.stringify(data));
};

export const clearUser = () => {
	localStorage.removeItem("userWebRugInfo");
};

export const getUserInfo = () => {
	return localStorage.getItem("userWebRugInfo")
		? JSON.parse(localStorage.getItem("userWebRugInfo"))
		: {};
};
