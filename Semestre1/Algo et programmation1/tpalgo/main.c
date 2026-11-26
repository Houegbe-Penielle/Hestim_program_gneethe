#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <stdbool.h>

/*int main()
{
    int entier;
    float reel;
    char caractere;
    printf("Entrez un entier, un reel et un caractere : \n");
    scanf("%d%f %c", &entier, &reel, &caractere);
    printf("Vous avez entre : %d, %.2f, %c\n",entier,reel,caractere);
    return 0;
}
*/
/*int main()
{
    int entier;
    float reel;
    char caractere;
    printf("Entier un entier : \n");
    scanf("%d",&entier);
    printf("Entrez un reel : \n");
    scanf("%f",&reel);
    //Vider le tampon avant de lire le caractere getchar();  //
    getchar();
    printf("Entrez un caractere : \n");
    scanf("%c",&caractere);
    printf("Les valeures saisies sont : \n");
    printf("Entier : %d\n",entier);
    printf("Reel : %2.f\n",reel);
    printf("Caractere : %c\n",caractere);
    return 0;
}
*/
/*int main()
{
    const float pi=3.14;
    float rayon,surface;
    printf("Veuillez entrer la valeur du rayon du cercle: \n");
    scanf("%f",&rayon);
    surface=rayon*rayon*pi;
    printf("La surface du cercle est:%.2f\n",surface);
    return 0;
}
*/
/*int main()
{
    int Qp,Pv;
    float CA;
    printf("Pogramme qui calcule le chiffre d'affaires\n");
    printf("Veuillez entrer la quantit\x82 de produits vendus:");
    scanf("%d",&Qp);
    printf("Veuillez entrer le prix de vente:");
    scanf("%d",&Pv);
    CA=Qp*Pv;
    printf("Le chiffre d'affaires de l'entreprise est: %.2f euro\n",CA);
    return 0;
}
*/
/*int main()
{
    int a=7, b=2;
    printf("%d\n", a/b);
    printf("%d\n", a%b);
    printf("%.1f\n", (float)a/b);
    float m=a/b;
    printf("%.2f\n",m);
}
*/
/*int main()
{
    int X, Y, Z;
    X=4;

    printf("%d\n", X++);
    printf("%d",X);
    return 0;
}
*/
/*int main()
{
    bool A;
    A= (5*15) < pow (5,5);
    printf("%d\n",A);
    A= (10-22) >=(5-9*2);
    printf("%d",A);
    return 0;
}
*/
/*int main()
{
    int A=5,B=6;
    bool C,D,E,F,G;
    printf("%d\n",A);
    printf("%d\n",B);
    C=(A < B)&&(B > 10);
    printf("%d\n",C);
    D=(A == 5)||(B > 10);
    printf("%d\n",D);
    E=!C;
    printf("%d\n",E);
    F=C||(E && D);
    printf("%d\n",F);
    G=(!E && F)||(C && D);
    printf("%d\n",G);
    return 0;
}
*/
/*TP1-Les instructions de base en C
Exercice_1*/
/*int main()
{
    int i=123;
    printf("i=%d;\n", i);
    printf("i=%2d;\n", i);
    printf("i=%5d;\n", i);
    printf("i=%05d;\n", i);
    printf("i=%-5d;\n", i);
    printf("i=%+d;\n", i);
    printf("i=%5.1d;\n", i);
    return 0;
}
*/
/*int main()
{
    int j= -12;
    printf("j=%d;\n", j);
    printf("j=%5d;\n", j);
    printf("j=%-5d;\n", j);
    printf("j=%06d;\n", j);
    return 0;
}
*/
/*int main()
{
    float f=12.345;
    printf("f=%f;\n", f);
    printf("f=%.0f;\n", f);
    printf("f=%.2f;\n", f);
    printf("f=%14f;\n", f);
    printf("f=%9.2f;\n", f);
    printf("f=%-9.2f;\n", f);
    return 0;
}
*/
//Exercice_2//
int main()
{
    int x;
    x= - 3 + 4 * 5 - 6;
    printf("a. x=%d \n", x);
    x= 3 + 4 % 5 - 6;
    printf("b. x=%d \n", x);
    x= - 3 * 4 % - 6 / 5;
    printf("c. x=%d \n", x);
    x=( 7 + 6 ) % 5 / 2;
    printf("d. x=%d \n", x);
    return 0;
}
