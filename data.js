// All assignment content lives here. Add or edit items and the page updates itself.
const assignments = [
 {
  "title": "Assignment 1",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to input a three digit number and print sum of its digits.",
    "label": "Script",
    "cmd": "echo \"Enter three digit number\"\nread number\nsum=0\nwhile [ $number -gt 0 ]\ndo\n  digit=$((number%10))\n  sum=$((sum+digit))\n  number=$((number/10))\ndone\necho \"Sum of digits is $sum\"",
    "out": "$ ./Assi3.sh\nEnter three digit number\n123\nSum of digits is 6"
   }
  ]
 },
 {
  "title": "Assignment 2",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to marks of a student in 3 subjects and display his percentage.",
    "label": "Script",
    "cmd": "echo \"Subject One Marks\"\nread m1\necho \"Subject Two Marks\"\nread m2\necho \"Subject Three Marks\"\nread m3\ntotal=$((m1+m2+m3))\npercentage=$((total*100/300))\necho \"Total Marks are $total\"\necho \"Percentage is $percentage %\"",
    "out": "$ ./Assi4.sh\nSubject One Marks\n90\nSubject Two Marks\n80\nSubject Three Marks\n70\nTotal Marks are 240\nPercentage is 80 %"
   }
  ]
 },
 {
  "title": "Assignment 3",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to input two numbers and print largest of them.",
    "label": "Script",
    "cmd": "echo \"Enter First Number\"\nread a\necho \"Enter Second Number\"\nread b\nif [ $a -gt $b ]\nthen\n  echo \" $a is a largest number \"\nelse\n  echo \" $b is a largest number \"\nfi",
    "out": "$ ./Assi5.sh\nEnter First Number\n56\nEnter Second Number\n65\n 65 is a largest number"
   }
  ]
 },
 {
  "title": "Assignment 4",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to accept the age of three students and find out the difference between the age of eldest and youngest student.",
    "label": "Script",
    "cmd": "echo \"Enter Age of Student One\"\nread a\necho \"Enter Age of Student Two\"\nread b\necho \"Enter Age of Student Three\"\nread c\nif [ $a -gt $b ] && [ $a -gt $c ]\nthen\n  eldest=$a\nelif [ $b -gt $a ] && [ $b -gt $c ]\nthen\n  eldest=$b\nelse\n  eldest=$c\nfi\nif [ $a -lt $b ] && [ $a -lt $b ]\nthen\n  youngest=$a\nelif [ $b -lt $a ] && [ $b -lt $c ]\nthen\n  youngest=$b\nelse\n  youngest=$c\nfi\ndiff=$((eldest-youngest))\necho \"Yougest Age is $youngest\"\necho \"Eldest Age is $eldest\"\necho \"Difference is $diff\"",
    "out": "$ ./Assi6.sh\nEnter Age of Student One\n23\nEnter Age of Student Two\n24\nEnter Age of Student Three\n22\nYougest Age is 23\nEldest Age is 24\nDifference is 1"
   }
  ]
 },
 {
  "title": "Assignment 5",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to accept an operator and two numbers from the user and display result.",
    "label": "Script",
    "cmd": "echo \"Enter First Number\"\nread a\necho \"Enter Second Number\"\nread b\necho \"Enter Operator (+,-,/,*)\"\nread op\ncase $op in\n  +) result=$((a+b)) ;;\n  -) result=$((a-b)) ;;\n  /) result=$((a/b)) ;;\n  \\*) result=$((a*b)) ;;\n  *) echo \"Invalid Operator\" ;;\nesac\necho \"Result For ($op) is $result\"",
    "out": "$ ./assi7.sh\nEnter First Number\n12\nEnter Second Number\n10\nEnter Operator (+,-,/,*)\n+\nResult For (+) is 22"
   }
  ]
 },
 {
  "title": "Assignment 6",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to input a number and print its factorial.",
    "label": "Script",
    "cmd": "echo \"Enter a Number\"\nread num\ni=1\nfact=1\nwhile [ $i -le $num ]\ndo\n  fact=$((fact*i))\n  i=$((i+1))\ndone\necho \"Factorial of $num is $fact\"",
    "out": "$ ./Assi8.sh\nEnter a Number\n5\nFactorial of 5 is 120"
   }
  ]
 },
 {
  "title": "Assignment 7",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to input a number and print its reverse.",
    "label": "Script",
    "cmd": "echo \"Enter a Number\"\nread num\nreverse=0\nwhile [ $num -gt 0 ]\ndo\n  remainder=$((num % 10))\n  reverse=$((reverse * 10 + remainder))\n  num=$((num / 10))\ndone\necho \"Reverse of $num is $reverse\"",
    "out": "$ ./assi9.sh\nEnter a Number\n123\nReverse of 0 is 321"
   }
  ]
 },
 {
  "title": "Assignment 8",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to input 10 numbers in an array and sort them in ascending order.",
    "label": "Script",
    "cmd": "echo \"Enter 10 Numbers\"\nfor ((i=0 ; i<10 ; i++))\ndo\n  read arr[$i]\ndone\n#Sorting in ascending order\nfor ((i=0; i<10; i++))\ndo\n  for ((j=0; j<9-i; j++))\n  do\n    if [ ${arr[$j]} -gt ${arr[$((j+1))]} ]\n    then\n      temp=${arr[$j]}\n      arr[$j]=${arr[$((j+1))]}\n      arr[$((j+1))]=$temp\n    fi\n  done\ndone\necho \"Numbers in Ascending order are\"\nfor ((i=0; i<10; i++))\ndo\n  echo -n \"${arr[$i]} \"\ndone",
    "out": "$ ./assi10.sh\nEnter 10 Numbers\n10\n9\n8\n7\n6\n5\n4\n3\n2\n1\nNumbers in Ascending order are\n1 2 3 4 5 6 7 8 9 10"
   }
  ]
 },
 {
  "title": "Assignment 9",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to input 10 numbers in an array and find the count of prime numbers.",
    "label": "Script",
    "cmd": "count=0\necho \"Enter 10 Numbers\"\nfor ((i=0; i<10; i++))\ndo\n  read arr[$i]\ndone\nfor ((i=0; i<10; i++))\ndo\n  num=${arr[$i]}\n  flag=0\n  if [ $num -lt 2 ]\n  then\n    flag=1\n  else\n    for ((j=2; j*j<num; j++))\n    do\n      if [ $((num % j)) -eq 0 ]\n      then\n        flag=1\n        break\n      fi\n    done\n  fi\n  if [ $flag -eq 0 ]\n  then\n    count=$((count + 1))\n  fi\ndone\necho \"Total Prime Numbers are : $count\"",
    "out": "$ ./assi11.sh\nEnter 10 Numbers\n2\n4\n5\n7\n8\n11\n13\n15\n17\n20\nTotal Prime Numbers are : 7"
   }
  ]
 },
 {
  "title": "Assignment 10",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to concatenate two strings.",
    "label": "Script",
    "cmd": "echo \"Enter string one\"\nread str1\necho \"Enter String two\"\nread str2\nconcat=\"$str1$str2\"\necho \"Concatenation of two strings is $concat\"",
    "out": "$ ./assi12.sh\nEnter string one\nString1\nEnter String two\nString2\nConcatination of two strings is String1String2"
   }
  ]
 },
 {
  "title": "Assignment 11",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to convert a string into upper case and lower case.",
    "label": "Script",
    "cmd": "echo \"Enter a String\"\nread str\nupper=${str^^}\nlower=${str,,}\necho \"Uppercase String is $upper\"\necho \"Lowercase String is $lower\"",
    "out": "$ ./assi13.sh\nEnter a String\nString\nUppercase String is STRING\nLowercase String is string"
   }
  ]
 },
 {
  "title": "Assignment 12",
  "items": [
   {
    "n": "",
    "q": "Write a shell script to print number is Armstrong or not.",
    "label": "Script",
    "cmd": "echo \"Enter a Number\"\nread num\ntemp=$num\nsum=0\nlen=${#num}\nwhile [ $temp -gt 0 ]\ndo\n  digit=$((temp%10))\n  power=$((digit**len))\n  sum=$((sum+power))\n  temp=$((temp/10))\ndone\nif [ $sum -eq $num ]\nthen\n  echo \"$num is Armstrong Number\"\nelse\n  echo \"$num is not a Armstrong Number\"\nfi",
    "out": "$ ./assi14.sh\nEnter a Number\n153\n153 is Armstrong Number\n\n$ ./assi14.sh\nEnter a Number\n50\n50 is not a Armstrong Number"
   }
  ]
 }
];
