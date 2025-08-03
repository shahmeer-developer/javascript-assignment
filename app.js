var a = "5"
var b = 2
var c = a+b
console.log(c)
// yeh result 52 arha h  q k dono ki type change hai ek string hai or dosra number yahan plus ka matlab ek jagah karna h addition nahi suppose yahan multiply ka nishan hota hai to yeh 10 deta


var a = 10;
var b = 5;
var c = ++a + b-- + --b
console.log(c)
// ++a = 11, b-- =5, --b=4 (c=11 + 5 + 4) post increment laga hai b-- m isliye yeh abhi update nahi howa bqi pre hain isliye unpr addition or substraction pehle e appky hogae hai
 
var a = "20";
var b = 3;
var c = +a*b
console.log(c)
// is ssawal me hme sting ki type change krni thi type change krne k liye initial me hmne + ki nishan lagaya h ta k java scrit smjh jaye k type change krni h

// write an expression remainder 1 ehen divided by 3 its simple is 3 only 3 makes it 1 
var a = 3;
var b = 3;
var c = a/b;
console.log(c)
 

var a = "hassan"
var b = "got"
var c = 88
var d = "marks in"
// var e  "in"
var f = "javascript"
var g = a+b+c+d+f+g +"!"
console.log(g)
// yeh mujhse nhi hopaya

var a = 5;
var b = a++ + ++a - --a;
console.log(b)
// a++=5, ++a=6, --a=5, (5 + 6 - 5) --a=? a variable ki value preincrement lgne ki wja se 6 hogae hai isliye --a mtlb k ab a-6 or predecrement h to minus 1 hok isme bchengen 5 yeh isme confusion thi sirf line by line hi nahi hr next stepo me hme cascade ka khyl rkhna hota h
 

// 5 variables which are illegal is
// nam koi number nhi hoskta jese 1,2,3
// nam alphabet se shuroo hoto osk shuroo me number ni lgaskte
// siwaye underscore or $ k kuch use nhi krna 
// ABC is not = to abc (jese me kisi ko nam dun ABC or target kru abc yeh nh chl pyega)