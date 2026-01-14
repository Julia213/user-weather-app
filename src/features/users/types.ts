export interface User {
  login: {
    uuid: string;
  };
  name: {
    first: string;
    last: string;
  };
  gender: string;
  email: string;
  picture: {
    large: string;
    medium: string;
  };
  location: {
    city: string;
    country: string;
    coordinates: {
      latitude: string;
      longitude: string;
    };
  };
}
