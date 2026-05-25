FROM gcc:latest

RUN apt-get update && apt-get install -y cmake

COPY . /usr/src/recommendation_system

WORKDIR /usr/src/recommendation_system

RUN mkdir build
WORKDIR /usr/src/recommendation_system/build

RUN cmake .. && make

CMD ["./recommendation_system"]