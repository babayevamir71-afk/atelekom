cumle = input("Cümle yaz: ")

cumle = cumle.strip()
cumle = cumle.lower()
cumle = cumle.replace("pis", "yaxşı")

say = cumle.count("a")

print(f"teze cümle: {cumle}  a herfinin sayi: {say}")
