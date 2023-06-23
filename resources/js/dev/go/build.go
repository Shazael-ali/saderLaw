package main

import (
	"bufio"
	"fmt"
	"log"
	"os"
	"os/exec"
	"strings"
	"sync"

	"github.com/joho/godotenv"
)

func main() {
	mode := os.Args[1:][0]

	fmt.Println(mode)

	err := godotenv.Load("../../../../.env")
	if err != nil {
		log.Fatal("Error loading .env file")
	}

	tiers := strings.Split(os.Getenv("TIERS"), ",")
	tiersLength := len(tiers)

	var wg sync.WaitGroup
	wg.Add(tiersLength)

	for _, tier := range tiers {
		go func(tier string, mode string) {
			defer wg.Done()
			fmt.Println(tier)
			execute(tier, mode)
		}(tier, mode)
	}

	wg.Wait()
	fmt.Println("Build Finished")

}

func execute(tier string, mode string) {

	var command string = fmt.Sprintf("vite build --config=../../../../vite.config.js --watch --force --mode %s:%s", mode, tier)
	if mode == "production" {
		command = strings.Replace(command, " --watch", "", -1)
	}

	fmt.Println(command)

	var arguments = strings.Split(command, " ")

	cmd := exec.Command("npx", arguments...)
	cmdReader, err := cmd.StdoutPipe()
	if err != nil {
		log.Fatal(err)
	}
	scanner := bufio.NewScanner(cmdReader)
	go func() {
		for scanner.Scan() {
			fmt.Println(scanner.Text())
		}
	}()
	if err := cmd.Start(); err != nil {
		log.Fatal(err)
	}
	if err := cmd.Wait(); err != nil {
		log.Fatal(err)
	}
}
