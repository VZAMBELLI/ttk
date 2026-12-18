#!/bin/bash
html="8593b09d-9483-497b-8565-5ec01076208f.html"

cat > "\$html" <<'HTML'
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OrbitaPay Checkout</title>
  <link rel="stylesheet" href="../_next/style.css">
  <style>
    body { font-family: Arial, sans-serif; background: #fff; margin: 0; padding: 0; }
    header { text-align: center; background: #000; color: white; padding: 12px; }
    #timer { font-size: 20px; color: #ff0000; text-align: center; margin-top: 10px; }
    .container { max-width: 900px; margin: 0 auto; padding: 20px; }
    .produto { border: 1px solid #eee; padding: 20px; margin: 20px 0; border-radius: 8px; }
    .avaliacao { border-top: 1px solid #ddd; margin-top: 10px; padding-top: 10px; }
    footer { background: #000; color: #fff; text-align: center; padding: 10px; }
  </style>
  <script>
    // Timer 5 minutos
    let t=300;function tick(){let m=Math.floor(t/60),s=t%60;document.getElementById("timer").textContent=\`⏳ 0\${m}:\${s<10?'0'+s:s}\`;t>0&&setTimeout(tick,1000);t--;}window.onload=tick;
  </script>
</head>
<body>
<header>
  <img src="../_next/comprar100%segura.png" alt="TikTok Shop" style="max-height:40px;">
  <h2>APROVEITA!</h2>
  <div id="timer"></div>
</header>

<div class="container">
  <h3>Você tem menos de 5 minutos para finalizar o pagamento e resgatar seu cupom promocional.</h3>

  <div class="produto">
    <h4>Kit 262 Cores Canetinhas Coloridas Edição Especial + Livro Para Colorir</h4>
    <p><strong>R$33,59</strong></p>
    <button style="background:#000;color:#fff;padding:10px 20px;border:none;border-radius:5px;">Comprar Agora</button>
  </div>

  <div class="avaliacao">
    <h5>Camila R.</h5>
    <img src="../_next/camilla.jpg" alt="Cliente 1" width="80">
    <p>Comprei pra minha filha e ela amou! As canetas são ótimas e o estojo é super organizado. Ótimo presente criativo!</p>
  </div>
  <div class="avaliacao">
    <h5>Isabela T.</h5>
    <img src="../_next/isabella.jpg" alt="Cliente 2" width="80">
    <p>Esse kit superou minhas expectativas! As canetas são maravilhosas, deslizam no papel, e os livros são uma verdadeira terapia. Amei demais!</p>
  </div>
  <div class="avaliacao">
    <h5>Juliana S.</h5>
    <img src="../_next/juliana.jpg" alt="Cliente 3" width="80">
    <p>Simplesmente apaixonada pelo kit! As canetas são incríveis e os livros da Bobbie são perfeitos pra relaxar. Super recomendo!</p>
  </div>
</div>

<footer>
  <p>Ambiente criptografado e 100% seguro • OrbitaPay</p>
</footer>
</body>
</html>
HTML
