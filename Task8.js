function deepCopy(obj) {
  if (obj === null || typeof obj !== "object") return obj;

  if (Array.isArray(obj)) {
    return obj.map(item => deepCopy(item));
  }

  let copy = {};
  for (let key in obj) {
    copy[key] = deepCopy(obj[key]);
  }
  return copy;
}

// test
const obj = {
  name: "John",
  address: {
    city: "New York",
    coordinates: { lat: 40.7128, lng: -74.006 }
  }
};

const newObj = deepCopy(obj);
console.log(newObj);