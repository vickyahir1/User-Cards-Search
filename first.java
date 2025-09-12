public class first {
    public static void Reverse(int number[]){
        int start = 0, end = number.length - 1;
        while(start<end){
            int temp = number[start];
            number[start] = number[end];
            number[end] = temp;
            start++;
            end--; 
        }
    }
    public static void main(String[] args) {
        System.out.println("Hello, world!");
        
        int number [] = {1,23,4,5,6,7,8,9,};
        Reverse(number);
        for(int i=0; i<number.length; i++){
            System.out.print(number[i] + " ");
        }
        System.out.println();
    }
}
