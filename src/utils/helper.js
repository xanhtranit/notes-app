export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const getInitials = (name) => {
  if (!name) return "";

  const words = name.trim().split(/\s+/); // tách theo mọi khoảng trắng

  //Nếu chỉ có 1 từ thì lấy chữ đầu của từ đó
  if (words.length === 1) {
    return words[0][0].toUpperCase();
  }

  const firstLetter = words[0][0];
  const lastLetter = words[words.length - 1][0];

  return (firstLetter + lastLetter).toUpperCase();
};
