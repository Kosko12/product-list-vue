#!/bin/bash

docker build -t product-list-vue .
docker run -it -p 8080:8080 --rm --name product-list-vue product-list-vue