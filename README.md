# ქვევრის სახლი

სასწავლო ვებგვერდი ქართული ღვინის შესახებ (HTML, CSS, JavaScript).

## დავალების პუნქტები
| მოთხოვნა | შესრულება |
|---|---|
| მინ. 4 გვერდი | 5 გვერდი |
| Responsive | ტელეფონი, ტაბლეტი, კომპიუტერი |
| მინ. 2 ფონტი | Noto Serif Georgian, Noto Sans Georgian |
| Hover | ღილაკები, ბმულები, ბარათები |
| Netlify და GitHub ბმულები | ყველა გვერდის ბოლოში (მისამართები ჩასაწერია) |
| SEO | title, description, canonical, Open Graph, sitemap, robots, JSON-LD |
| 2MB-ზე ნაკლები | დიახ |
| ფორმები | რეგისტრაცია, შესვლა, კონტაქტი |

## 1. GitHub-ზე ატვირთვა
1. github.com → New repository → სახელი `qvevri-site` → Public → Create.
2. "uploading an existing file" → გადაათრიე საქაღალდის **შიგთავსი** (index.html მთავარ დონეზე უნდა იყოს).
3. Commit changes.

## 2. Netlify-ზე გამოქვეყნება
1. app.netlify.com → შედი GitHub-ით.
2. Add new project → Import an existing project → GitHub → `qvevri-site`.
3. Build command და Publish directory ცარიელი დატოვე → Deploy.
4. საკონტაქტო ფორმისთვის: Forms განყოფილებაში ჩართე form detection და თავიდან გაუშვი Deploy.

## 3. ბმულების ჩაწერა
1. `js/main.js`-ის თავში ჩაწერე GitHub-ისა და Netlify-ის მისამართები.
2. თუ Netlify-ის მისამართი `https://qvevris-saxli.netlify.app`-ისგან განსხვავდება, შეცვალე ის ყველა `.html` ფაილში, `sitemap.xml`-სა და `robots.txt`-ში.
3. GitHub-ზე ცვლილებების შენახვის შემდეგ Netlify თავად განაახლებს საიტს.

## შენიშვნა
რეგისტრაცია/შესვლა საცდელია: მონაცემები მხოლოდ ბრაუზერში ინახება, სერვერი არ არის.
