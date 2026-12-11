#include <stdio.h>
#include <ctype.h>
#include <stdlib.h>
#include <time.h>

#define TOTAL_QUESTIONS 25
#define QUESTIONS_PER_GAME 5

typedef struct {
    const char *question;
    const char *options[4];
    char correct_answer;
    const char *correct_text;
} Question;

int main(void)
{
    Question questions[TOTAL_QUESTIONS] = {
        {
            "Which language is used in this project?",
            {"Java", "C", "Python", "HTML"}, 'B', "C"
        },
        {
            "Which function displays output in C?",
            {"printf()", "scanf()", "input()", "display()"}, 'A', "printf()"
        },
        {
            "Which header file declares printf() and scanf()?",
            {"math.h", "string.h", "stdio.h", "time.h"}, 'C', "stdio.h"
        },
        {
            "Which statement is used for decision-making?",
            {"if", "include", "define", "return only"}, 'A', "if"
        },
        {
            "Which loop repeats statements while a condition holds?",
            {"switch", "while", "break", "return"}, 'B', "while"
        },
        {
            "Which symbol ends most C statements?",
            {".", ":", ";", ","}, 'C', "semicolon (;)"
        },
        {
            "Which format specifier is commonly used to print an int?",
            {"%f", "%c", "%s", "%d"}, 'D', "%d"
        },
        {
            "Which function reads formatted input in C?",
            {"printf()", "scanf()", "puts()", "getchar()"}, 'B', "scanf()"
        },
        {
            "What is the index of the first element in a C array?",
            {"0", "1", "-1", "It has no index"}, 'A', "0"
        },
        {
            "Which keyword declares a read-only variable?",
            {"static", "volatile", "const", "extern"}, 'C', "const"
        },
        {
            "Which operator is used to get the address of a variable?",
            {"*", "&", "%", "#"}, 'B', "&"
        },
        {
            "Which operator accesses a value through a pointer?",
            {"&", "->", "*", "."}, 'C', "*"
        },
        {
            "Which data type stores a single character?",
            {"char", "string", "text", "character"}, 'A', "char"
        },
        {
            "Which keyword immediately exits a loop?",
            {"skip", "stop", "continue", "break"}, 'D', "break"
        },
        {
            "Which keyword skips to the next loop iteration?",
            {"break", "continue", "return", "exit"}, 'B', "continue"
        },
        {
            "Which operator checks whether two values are equal?",
            {"=", "==", "!=", ">="}, 'B', "=="
        },
        {
            "Which function returns the length of a string?",
            {"sizeof()", "strcpy()", "strlen()", "strcmp()"}, 'C', "strlen()"
        },
        {
            "Which header file contains string-handling functions?",
            {"stdio.h", "stdlib.h", "ctype.h", "string.h"}, 'D', "string.h"
        },
        {
            "What does the 'return 0;' statement commonly indicate in main()?",
            {"The program failed", "The program ended successfully",
             "Repeat the program", "Print zero"}, 'B',
            "The program ended successfully"
        },
        {
            "Which loop is guaranteed to execute its body at least once?",
            {"for", "while", "do-while", "None of these"}, 'C', "do-while"
        },
        {
            "Which operator gives the remainder after division?",
            {"/", "*", "%", "//"}, 'C', "%"
        },
        {
            "Which function can allocate memory dynamically?",
            {"malloc()", "printf()", "strlen()", "fopen()"}, 'A', "malloc()"
        },
        {
            "Which keyword is used to define a structure?",
            {"union", "struct", "enum", "typedef"}, 'B', "struct"
        },
        {
            "Which preprocessor directive includes a header file?",
            {"#define", "#include", "#ifdef", "#pragma"}, 'B', "#include"
        },
        {
            "Which function opens a file in C?",
            {"openfile()", "read()", "fopen()", "file()"}, 'C', "fopen()"
        }
    };

    int order[TOTAL_QUESTIONS];
    int score = 0;

    /* Start with all question indexes, then shuffle them. */
    for (int i = 0; i < TOTAL_QUESTIONS; i++) {
        order[i] = i;
    }

    srand((unsigned int)time(NULL));

    /* Fisher-Yates shuffle: every game gets five distinct random questions. */
    for (int i = TOTAL_QUESTIONS - 1; i > 0; i--) {
        int j = rand() % (i + 1);
        int temp = order[i];
        order[i] = order[j];
        order[j] = temp;
    }

    printf("====================================\n");
    printf("          QUIZ GAME USING C\n");
    printf("====================================\n");
    printf("You will get 5 random questions each time you play.\n");
    printf("Choose A, B, C, or D for each question.\n\n");

    for (int i = 0; i < QUESTIONS_PER_GAME; i++) {
        Question current = questions[order[i]];
        char answer = '\0';
        int valid_answer = 0;

        /* Keep repeating this question until the user enters A, B, C, or D. */
        while (!valid_answer) {
            char input[100];
            int first = 0;
            int last;

            printf("%d. %s\n", i + 1, current.question);
            for (int option = 0; option < 4; option++) {
                printf("%c. %s\n", 'A' + option, current.options[option]);
            }

            printf("Your answer (A/B/C/D): ");
            if (fgets(input, sizeof(input), stdin) == NULL) {
                printf("\nInput error. Ending quiz.\n");
                return 1;
            }

            /* Ignore surrounding whitespace, but reject multiple answers. */
            while (input[first] != '\0' && isspace((unsigned char)input[first])) {
                first++;
            }
            last = first;
            while (input[last] != '\0' && input[last] != '\n' &&
                   input[last] != '\r') {
                last++;
            }
            while (last > first && isspace((unsigned char)input[last - 1])) {
                last--;
            }

            if (last - first == 1) {
                answer = (char)toupper((unsigned char)input[first]);
                if (answer == 'A' || answer == 'B' ||
                    answer == 'C' || answer == 'D') {
                    valid_answer = 1;
                }
            }

            if (!valid_answer) {
                printf("Invalid input! Please answer only A, B, C, or D.\n\n");
            }
        }

        if (answer == current.correct_answer) {
            printf("Correct!\n\n");
            score++;
        } else {
            printf("Incorrect. Correct answer: %c. %s\n\n",
                   current.correct_answer, current.correct_text);
        }
    }

    /* ANSI escape codes add color in terminals that support them. */
    const char *GREEN = "\033[32m";
    const char *YELLOW = "\033[33m";
    const char *RED = "\033[31m";
    const char *RESET = "\033[0m";
    const char *result_color;

    if (score >= 4) {
        result_color = GREEN;       /* 4/5 or 5/5 */
    } else if (score == 3) {
        result_color = YELLOW;      /* 3/5 */
    } else {
        result_color = RED;         /* 0/5, 1/5 or 2/5 */
    }

    printf("====================================\n");
    printf("              QUIZ RESULT\n");
    printf("====================================\n");
    printf("%sYour score: %d out of %d%s\n",
           result_color, score, QUESTIONS_PER_GAME, RESET);

    if (score >= 4) {
        printf("%sExcellent work! You passed the quiz.\n%s", GREEN, RESET);
    } else if (score == 3) {
        printf("%sGood effort! Keep practising.\n%s", YELLOW, RESET);
    } else if (score <= 1) {
        printf("%sFAIL! You need more practice.\n%s", RED, RESET);
    } else {
        printf("%sKeep learning and try again.\n%s", RED, RESET);
    }

    return 0;
}
