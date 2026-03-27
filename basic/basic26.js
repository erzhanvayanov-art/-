export function splitAndMergeStrings(strArr) {
  const result = [];
  let i = 0;

  while (i < strArr.length) {
    const str = strArr[i];
    const len = str.length;

    if (len > 1) {
      const mid = Math.ceil(len / 2);
      result.push(str.slice(0, mid), str.slice(mid));
    } else {
      result.push(str);
    }

    i++;
  }

  return result;
}