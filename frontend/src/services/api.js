import axios from "axios";
//axios means send the http request to the backend 
//post.put,delete.get,patch

const API = axios.create({
  baseURL: "http://localhost:5000/api",//comman backednd url
  headers: {                            //headers mens it tell backend we sending data the json format
    "Content-Type": "application/json",
  },
});

//jwt token 
API.interceptors.request.use(
  (config) => { //api request information is store 
    const token =
      localStorage.getItem("token");

    if (token) {
      config.headers.Authorization =//jwt token is add to the api request authorization hedader..
        `Bearer ${token}`;
    }

    return config;//modifying reqest forword to backend..
  },

  (error) => {
    return Promise.reject(error);//error occure sending and creating this part of the code run..
  }
);


// response error handling...
API.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error(
    "API Error:",
     error.response?.data ||
      error.message
    );
    return Promise.reject(error);
  }
);

//auth api
export const registerUser = (data) =>
  API.post(
    "/auth/register",
    data
  );
export const loginUser = (data) =>
  API.post(
    "/auth/login",
    data
  );
export const verifyEmail = (data) =>
  API.post(
    "/auth/verify-email",
    data
  );
export const resendOTP = (data) =>
  API.post(
    "/auth/resend-otp",
    data
  );
export const getProfile = () =>
  API.get(
    "/auth/profile"
  );


//property api
export const getProperties = () =>//backend all property get 
  API.get(
  "/properties"
  );

export const getPropertyById = (id) =>//specific property get by id 
  API.get(
   `/properties/${id}`
  );

export const addProperty = (data) =>
  API.post(
   "/properties",
    data
  );

export const updateProperty = (
  id,
  data
) =>
  API.put(
    `/properties/${id}`,
    data
  );
export const deleteProperty = (id) =>
  API.delete(
    `/properties/${id}`
  );


//saved property api
export const saveProperty = (
  propertyId
) =>
  API.post(
    `/saved-properties/${propertyId}`
  );

export const getSavedProperties = () =>
  API.get(
    "/saved-properties"
  );

export const removeSavedProperty = (
  propertyId
) =>
  API.delete(
    `/saved-properties/${propertyId}`
  );


//renant request api
export const createRentalRequest = (
  propertyId,
  data
) =>
  API.post(
    `/rental-requests/${propertyId}`,
    data
  );

export const getTenantRequests = () =>
  API.get(
    "/rental-requests/tenant"
  );

export const getOwnerRequests = () =>
  API.get(
    "/rental-requests/owner"
  );

export const acceptRentalRequest = (
  requestId
) =>
  API.put(
    `/rental-requests/${requestId}/accept`
  );

export const rejectRentalRequest = (
  requestId
) =>
  API.put(
    `/rental-requests/${requestId}/reject`
  );


//Booking api
export const createBooking = (
  propertyId,
  data
) =>
  API.post(
    `/bookings/property/${propertyId}`,
    data
  );

export const getTenantBookings = () =>
  API.get(
    "/bookings/my"
  );

export const getOwnerBookings = () =>
  API.get(
    "/bookings/owner"
  );

export const updateBookingStatus = (
  bookingId,
  status
) =>
  API.put(
    `/bookings/${bookingId}/status`,
    {
      status,
    }
  );

export const cancelBooking = (
  bookingId
) =>
  API.put(
    `/bookings/${bookingId}/cancel`
  );


//admin api
// Admin Dashboard
export const getAdminDashboard = () =>
  API.get(
    "/admin/dashboard"
  );

//admin-user
export const getAllUsers = () =>
  API.get(
    "/admin/users"
  );

export const deleteAdminUser = (
  userId
) =>
  API.delete(
    `/admin/users/${userId}`
  );


//admin-owner
export const getAllAdminOwners = () =>
  API.get(
    "/admin/owners"
  );


//admin-property
export const getAllAdminProperties = () =>
  API.get(
    "/admin/properties"
  );

export const updateAdminPropertyStatus = (
  propertyId,
  status
) =>
  API.patch(
    `/admin/properties/${propertyId}/status`,
    {
      status,
    }
  );

export const deleteAdminProperty = (
  propertyId
) =>
  API.delete(
    `/admin/properties/${propertyId}`
  );


//admin-booking
export const getAllAdminBookings = () =>
  API.get(
    "/admin/bookings"
  );

export const updateAdminBookingStatus = (
  bookingId,
  status
) =>
  API.patch(
    `/admin/bookings/${bookingId}/status`,
    {
      status,
    }
  );

export const deleteAdminBooking = (
  bookingId
) =>
  API.delete(
    `/admin/bookings/${bookingId}`
  );


//default api
export default API;