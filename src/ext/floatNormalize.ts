const normalize = (float: number) => {
  return Math.round(float * 100) / 100;
};

export default normalize;
