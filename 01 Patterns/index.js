// first pattern
{
  let n = 5

  for (i = 0; i < n; i++) {
    let print = "";
    for (j = 0; j < n; j++) {
      print += ("* ")
    }
    console.log(print)
  }
}
//Right_angle
{
  let n = 8
  for (let i = 0; i < n; i++) {
    let result = ""
    for (let j = 0; j <= i; j++) {
      result += "* "
    }
    console.log(result)
  }
}

//pattern 3
{
  let n = 5
  for (let i = 1; i <= n; i++) {
    let result = ""
    for (let j = 1; j <= i; j++) {
      result += j
    }
    console.log(result);
  }
}
//pattern 4
{
  let n = 5
  for (let i = 1; i <= n; i++) {
    let result = ""
    for (let j = 1; j <= i; j++) {
      result += i
    }
    console.log(result);
  }
}
//pattern 5
{
  let n = 5
  for (let i = 1; i <= n; i++) {
    let result = ""
    for (let j = 1; j <= n - i + 1; j++) {
      result += "* "
    }
    console.log(result);
  }
}

//pattern 6
{
  let n = 5
  for (let i = 1; i < n; i++) {
    let result = ""
    for (let j = 1; j <= n - i + 1; j++) {
      result += j
    }
    console.log(result);
  }
}
//pattern 7 
{
  let n = 5
  for (let i = 0; i < n; i++) {
    let result = ""
    for (let j = 0; j < n - i - 1; j++) {
      result += " "
    }
    for (let j = 0; j < 2 * i + 1; j++) {
      result += "*"
    }
    for (let j = 0; j < n - i - 1; j++) {
      result += " "
    }
    console.log(result);
  }
}
// pattern 8
{
  let n = 5
  for (let i = 0; i <= n; i++) {
    let result = ""
    for (let j = 0; j < i; j++) {
      result += " "
    }
    for (let j = 0; j < 2 * n - 2 * i - 1; j++) {
      result += "*"
    }
    for (let j = 0; j < i; j++) {
      result += " "
    }
    console.log(result);
  }
}

//pattern 9
{
  let n = 5
  for (let i = 0; i < n; i++) {
    let result = ""
    for (let j = 0; j < n - i - 1; j++) {
      result += " "
    }
    for (let j = 0; j < 2 * i + 1; j++) {
      result += "*"
    }
    for (let j = 0; j < n - i - 1; j++) {
      result += " "
    }
    console.log(result);
  }
  for (let i = 0; i <= n; i++) {
    let result = ""
    for (let j = 0; j < i; j++) {
      result += " "
    }
    for (let j = 0; j < 2 * n - 2 * i - 1; j++) {
      result += "*"
    }
    for (let j = 0; j < i; j++) {
      result += " "
    }
    console.log(result);
  }
}

//pattern 10 
{
  let n = 5;
  for (let i = 0; i < 2 * n - 1; i++) {
    let star = i + 1;
    let res = ""
    if (i >= n) { star = 2 * n - i - 1 }
    for (let j = 0; j < star; j++) {
      res += "*"
    }
    console.log(res);
  }
}
//pattern 11
{
  let n = 5
  for (let i = 0; i < n; i++) {
    let res = ''

    for (let j = 0; j <= i; j++) {
      if ((j + i) % 2 === 0) {
        res += 1
      }
      else { res += 0 }
    }
    console.log(res);
  }
}

//patterns 12 
{
  let n = 4
  for (let i = 0; i < n; i++) {
    let res = ""
    //number 
    for (let j = 0; j <= i; j++) {
      res += j + 1
    }
    //space
    for (let j = 0; j < 2 * n - 2 * i - 2; j++) {
      res += " "
    }
    // number
    for (let j = i; j >= 0; j--) {
      res += j + 1
    }
    console.log(res);
  }
}

//pattern 13
{
  let n = 5
  for (let i = 0; i < n; i++) {
    let number = 1
    res = ""
    for (let j = 0; j <= i; j++) {
      res += number + j
    }
    console.log(res);
  }
}
//pattern 14
{
  let n = 5;
  for (let i = 0; i < n; i++) {
    let res = " "
    for (let ch = 65; ch <= 65 + i; ch++) {
      res += String.fromCharCode(ch)
    }
    console.log(res);
  }

}

//pattern 15
{
  let n = 5;
  for (let i = 0; i < n; i++) {
    let res = " "
    for (let ch = 65; ch <= 65 + n - i - 1; ch++) {
      res += String.fromCharCode(ch)
    }
    console.log(res);
  }

}
//pattern 16 
{
  let n = 5;
  for (let i = 0; i < n; i++) {
    let res = " "
    for (let j = 65; j <= 65 + i; j++) {
      res += String.fromCharCode(65 + i)
    }
    console.log(res);
  }
}
//pattern 17
{
  let n = 5
  for (let i = 0; i < n; i++) {
    let res = "";
    for (let j = 0; j < n - i - 1; j++) {
      res += " "
    }
    for (let j = 65; j <= 65 + i; j++) {
      res += String.fromCharCode(j)
    }
    for (let j = 65 + i - 1; j >= 65; j--) {
      res += String.fromCharCode(j)
    }
    console.log(res);
  }
}

//pattern 18

{
  let n = 5;
  for (let i = 0; i < n; i++) {
    let res = ""
    for (let j = 65 + n - i - 1; j <= 65 + n - 1; j++) {
      res += String.fromCharCode(j)
    }
    console.log(res);
  }
}
//pattern 19
{
  let n = 5;
  for (let i = 0; i < n; i++) {
    let res = "";
    for (let j = 0; j < n - i; j++) {
      res += "*"
    }
    for (let j = 0; j < 2 * i; j++) {
      res += " "
    }
    for (let j = 0; j < n - i; j++) {
      res += "*"
    }
    console.log(res);
  }
  for (let i = 0; i < n; i++) {
    let res = "";
    for (let j = 0; j <= i; j++) {
      res += "*"
    }
    for (let j = 0; j < 2 * n - 2 * i - 2; j++) {
      res += " "
    }
    for (let j = 0; j <= i; j++) {
      res += "*"
    }
    console.log(res);
  }
}
//pattern 20
{
  {
    let n = 5;
    let space = 2 * n - 2;

    for (let i = 0; i < 2 * n - 1; i++) {
      let res = "";
      let start = i + 1;//to match the idx 1

      if (i >= n) {
        start = 2 * n - i - 1;
      }

      // First Star
      for (let j = 0; j < start; j++) {
        res += "*";
      }

      // Space
      for (let j = 0; j < space; j++) {
        res += " ";
      }

      // Last Star
      for (let j = 0; j < start; j++) {
        res += "*";
      }

      if (i < n - 1) {
        space -= 2;
      } else {
        space += 2;
      }

      console.log(res);
    }
  }
}
//pattern21
{
  let n = 5;
  for (let i = 0; i < n; i++) {
    let res = "";
    for (let j = 0; j < n; j++) {
      if (i === 0 || i === n - 1 || j === 0 || j === n - 1) {
        res += "*"
      } else {
        res += " "
      }
    }
    console.log(res);
  }
}

//pattern 22
{
  let n = 4
  for (let i = 0; i < 2 * n - 1; i++) {
    let res = ""
    for (let j = 0; j < 2 * n - 1; j++) {
      let lastidx = 2 * n - 2 //2*4 =8 then for get the last idx we use n-1 so 8-1= 7 and we are using 0 base indexing so -1 aro hoby ty 7-1 =6
      let top = i;
      let left = j;
      let right = lastidx - j // right side e toh j e move kor6y 
      let bottom = lastidx - i // karon bottom side r up side er index toh i 
      let min = Math.min(top, left, right, bottom)
      res += n - min
    }
    console.log(res);
  }
}