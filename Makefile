.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara165 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara165 demo

grafico:
	./bin/ara165 grafico assets/grafico.svg

serve:
	./bin/ara165 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara165 grafico /tmp/ara165-grafico-check.svg
	diff assets/grafico.svg /tmp/ara165-grafico-check.svg
	./bin/ara165 demo > /dev/null
	./bin/ara165 decidir exemplo/decisao.json > /dev/null

clean:
	rm -rf node_modules dist
