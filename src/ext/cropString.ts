type TStringCropped = {
  value: string;
  trucated: boolean;
  origin?: string;
};

export default function cropString(str: string, length: number): TStringCropped {
  if (str.length > length) {
    return {
      value: str.slice(0, length) + '...',
      trucated: true,
      origin: str
    };
  }
  return {
    value: str,
    trucated: false
  };
}
